const cron = require('node-cron')
const Clog = require('../helper/appHelper')
const User = require('../schemas/userSchema')

const resetMonthlyTotalCheckin = async () => {
    const date = Date.now()
    try {
        const users = await User.updateMany({}, {monthlyTotalCheckin: 0}, {new: true, upsert: true})
        Clog.ok(`${date}: all user's monthly total checkin has been reset to 0`)
    } catch (err) {
        Clog.bad(err)        
    }
}

cron.schedule('* * * * *', async () => {
    await resetMonthlyTotalCheckin()
})