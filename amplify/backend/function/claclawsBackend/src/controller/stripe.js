const Result = require('../helper/results')
const stripe = require('stripe')(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY)
const Clog = require('../helper/appHelper')

const endpointSecret = "whsec_a61141d50deb87a4df5b269497e00f08da4f6e6dc3bb162f1363cb0c4ce7066a"
const My_DOMAIN = "http://localhost:3000/test/stripeTest2"

const calculateOrderAmount = items => {
    // Calculate the order total on the server to prevent
    // people from directly manipulating the amount on the client
    return 888
}

// normal payment
module.exports.createPaymentIntent = async (req, res) => {
    const result = new Result()    
    const  {items} = req.body
    
    try {
        // Create a PaymentIntent with the order amount and currency        
        const paymentIntent = await stripe.paymentIntents.create({
            amount: calculateOrderAmount(items),
            currency: "cad",
            // optional in new version
            automatic_payment_methods: {
                enabled: true,
            }
        })
        result.setSuccessMessage("payment intent created")
        result.setData(paymentIntent.client_secret)
        return res.status(result.code).json(result)
    } catch (err) {
        Clog.bad(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)       
    }
}

// endpoint for webhook
module.exports.stripeEndpoint = ((req, res) => {
    const result = new Result()
    const sig = req.headers['stripe-signature']
    let event

    try {
        event = stripe.webhooks.constructEvent(req.rawBody, sig, endpointSecret)

        // handle the event
        switch(event.type) {
            case 'payment_intent.succeeded':
                // Then define and call a function to handle the event payment_intent.succeeded
                break;
            case 'payment_intent.created':
                break;
            case 'charge.succeeded':
                Clog.info('charge.succeeded successfully')
                break;
            case 'payment_intent.requires_action':
                break;
            case 'payment_intent.payment_failed':
                Clog.info('payment failed')
                break;
            case 'charge.failed':
                Clog.info('charge failed')
                break;
            // ... handle oher event type
            default:
                Clog.warning(`Unhandled event type ${event.type}`)
        }
        result.setSuccessMessage("event read successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        Clog.bad(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
})


// subscript part

// 1. create a product model
// 2. create the customer
module.exports.createStripeCustomer = async(req, res) => {
    const result = new Result()
    const {email, name} = req.body
    try{
        if(existingCustomers.data.length > 0) {
            throw "stripe customer already exist"
        }
        const customer = await stripe.customers.create({
            email: email,
            name: name,            
            shipping: {
                address: {
                    city: 'Markham',
                    country: 'CA',
                    line1: '888 Attilio St.',
                    postal_code: 'R3T2K1'
                },
                name: name,
            },
            address: {
                city: 'Markham',
                country: 'CA',
                line1: '888 Attilio St.',
                postal_code: 'R3T2K1',
                state: 'Ontario'
            }
        })
        result.setSuccessMessage("Create stripe customer successfully")
        result.setData(customer)
        return res.status(result.code).json(result)
    } catch (err) {
        Clog.bad(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.createStripeSubscription = async (req, res) => {
    const result = new Result()
    const {priceId, customerId} = req.body
    try{
        const subscription = await stripe.subscriptions.create({
            customer: customerId,
            items: [{
                price: priceId,
            }],
            payment_behavior: 'default_incomplete',
            payment_settings: {save_default_payment_method: 'on_subscription'},
            expand: ['latest_invoice.payment_intent']         
        })
        result.setSuccessMessage("Create stripe subscription successfully")
        result.setData(subscription)
        return res.status(result.code).json(result)
    } catch (err) {
        Clog.bad(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

// 这个不是自定义
module.exports.createCheckoutSession = async (req, res) => {
    const result = new Result()
    const {priceId, customerId} = req.body
    try{
        const prices = await stripe.prices.list({
            lookup_keys: [req.body.lookup_key],
            // 列举关联对象
            expand: ['data.product']
        })

        const session = await stripe.checkout.sessions.create({
            billing_address_collection: 'auto',
            line_items: [
                {
                    price: prices.data[0].id,
                    // for metered billing, do not pass quantity
                    quantity: 1,
                }
            ],
            mode: 'subscription',
            success_url: `${My_DOMAIN}/?success=true&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${My_DOMAIN}?canceled=true`,
            // 定位到自己的页面
        })

        console.log("session check ===> ", session)

        return res.redirect(303, session.url)
    } catch (err) {
        Clog.bad(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

// For demonstration purpose, we're using the Checkout session to retrieve the customer ID.
// Typically this is stored alongside the authenticated user in your database.
module.exports.createPortalSession = async (req, res) => {
    const result = new Result()
    const { session_id } = req.body
    try{
        const checkoutSession = await stripe.checkout.sessions.retrieve(session_id)

        // This is the url to which the customer will be redirected when they are done
        // managing their billing with the portal.

        const returnUrl = My_DOMAIN

        const portalSession = await stripe.billingPortal.sessions.create({
            customer: checkoutSession.customer,
            return_url: returnUrl
        })

        return res.redirect(303, portalSession.url)
    } catch (err) {
        Clog.bad(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

// ======= customized product start =======
// 1. create or retrieve product
const getProductFromStripe = async (productName) => {
    let product
    // attempt to retrieve product
    let products = await stripe.products.search({
        query: `active:\"true\" AND name:\"${productName}\"`
    })

    if(products.data.length > 0) {
        product = products.data[0]
    } else {
        // create product if not found
        product = await stripe.products.create({
            name: productName
        })
    }
    return product
}

// 2. create or retrieve price for the product
const getProductPriceFromStripe = async(amount, recurring, productId) => {
    let price

    // attempt to retrieve price in product
    // 这里可用 stripe.prices.list
    let prices = await stripe.prices.search({
        query: `active: \"true\" AND currency: \"cad\" AND product: \"${productId}\" AND type: \"recurring\"`
    })

    if(prices?.data) {
        prices = prices.data.filter(item => item?.recurring?.interval === recurring && item?.unit_amount === Number(amount))
    }
    if(prices?.length > 0) {        
        price = prices[0]
    } else {
        // create price for the product if not found
        price = await stripe.prices.create({
            unit_amount: amount,
            currency: 'cad',
            recurring: {interval: recurring},
            product: productId
        })
    }
    return price
}

// 3. create or retrieve customer
const getCustomerFromStripe = async (email) => {
    let customer
    customer = await stripe.customers.list({email, limit: 1})
    if(customer?.data?.length > 0) {
        customer = customer.data[0]
    } else {
        customer = await stripe.customers.create({
            email: email,
            name: 'Fake Name',            
            shipping: {
                address: {
                    city: 'Markham',
                    country: 'CA',
                    line1: '888 Attilio St.',
                    postal_code: 'R3T2K1'
                },
                name: 'Shipping Name',
            },
            address: {
                city: 'Markham',
                country: 'CA',
                line1: '888 Attilio St.',
                postal_code: 'R3T2K1',
                state: 'Ontario'
            }
        })
    }

    return customer
}

// 4. create customized payment intent when create new subscription(optional)
const createCustomizedPaymentIntent = async (amount, customerId) => {
    const paymentIntent = await stripe.paymentIntents.create({
        amount: amount,
        currency: 'cad',
        customer: customerId,
        payment_method_types: ['card']
    })
    return paymentIntent
}

// 5. update customer's payment method for future payment
const updateCustomerFromStripe = async (customerId, paymentMethod) => {
    // attach payment method to customer first, then update customer
    await stripe.paymentMethods.attach(
        paymentMethod,
        {
            customer: customerId
        }
    )    
    const customer = await stripe.customers.update(
        customerId,
        {
            invoice_settings: {
                default_payment_method: paymentMethod
            }
        }
    )
    return customer
}

// 5. create subscription
const getSubscriptionFromStripe = async (customerId, priceId) => {
    let subscription

    subscription = await stripe.subscriptions.list({
        status: "incomplete",
        customer: customerId,
        price: priceId,
        expand: ['data.latest_invoice.payment_intent'],
    })

    if(subscription.data.length > 0) {
        subscription = subscription.data[0]
    } else {
        subscription = await stripe.subscriptions.create({
            customer: customerId,
            items: [{price: priceId}],
            // default_payment_method: paymentMethod
            payment_behavior: 'default_incomplete',
            payment_settings: {save_default_payment_method: 'on_subscription'},
            expand: ['latest_invoice.payment_intent'],
    })
    }
    return subscription
}

// util: getRecurring
const getRecurring = (str) => {
    if(str === 'oneTime') {
        // temperory
        return 'day'
    } else if (str === 'oneMonth') {
        return 'month'
    } else if (str === 'oneYear') {
        return 'year'
    } else {
        return undefined
    }
}

module.exports.createCustomizedProduct = async (req, res) => {
    const result = new Result()
    const {email, productName, selection, amount} = req.body

    try{
        // create or retrieve customer
        const customer = await getCustomerFromStripe(email)
        if(getRecurring(selection) === 'day') {
            const paymentIntent = await createCustomizedPaymentIntent(amount, customer.id)
            result.setSuccessMessage("payment intent generate successfully")
            result.setData(paymentIntent.client_secret)
            return res.status(result.code).json(result)
        }
        // create or retrieve product
        const product = await getProductFromStripe(productName)

        // create or retrieve price for the product
        const price = await getProductPriceFromStripe(amount, getRecurring(selection), product.id)

        // create subscription
        const subscription = await getSubscriptionFromStripe(customer.id, price.id, amount)

        if(subscription?.status === 'active') {
            result.setSuccessMessage('Subscription successfully')
            return res.status(result.code).json(result)
        } else if(subscription.status = "incomplete" && subscription?.latest_invoice?.payment_intent.status === 'requires_payment_method') {
            result.setSuccessMessage("need more action")
            result.setData(subscription.latest_invoice.payment_intent.client_secret)
            return res.status(result.code).json(result)
        } else {
            throw 'Subscription failed'
        }
    } catch(err) {
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

// ======= customized product end =======

