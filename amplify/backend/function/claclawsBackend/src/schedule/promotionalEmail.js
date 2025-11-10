const mailSender=require("../config/mailSender");
const {promotionTemplate}=require("../templates/promotionTemplate");

const promotions=async (userData)=>{
    console.log("Promotions Called")
    
    //* List of User Email
    const maillist=await userData.map(el=>mailSender(
        el.email,
        'Announcement from Claclaws !',
        promotionTemplate(el.userName)
    ));

    try{
        const resultforAll=await Promise.all(maillist)
        console.log("Email for Promotions Successfully Sent to all Users !")
    }
    catch(err){
        console.log("Email for Promotions Failed to Sent to all Users ! => 💣")
        console.log(err)
    }
}


module.exports= promotions;