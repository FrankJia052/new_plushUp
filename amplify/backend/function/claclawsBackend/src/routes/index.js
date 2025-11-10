const {Router} = require('express')
const publicRoute = require('./publicRoute')
const userRoute = require('./userRoute')
const adminRoute = require('./adminRoute')
const testRoute = require('./testRoute')

const routes = Router()

routes.use('/public', publicRoute)
routes.use('/user', userRoute)
routes.use('/admin', adminRoute)
routes.use('/test', testRoute)

routes.use((req, res) => {
    res.status(404).json({error: "Route not found"})
})

module.exports = routes
