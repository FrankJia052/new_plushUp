
document.addEventListener("DOMContentLoaded", function() {
    let qrcode = new QRCode(document.getElementById("qrcode"), {
        text: "https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev/v2/claclaws/test/auth",
        width: 128,
        height: 128
    })
})