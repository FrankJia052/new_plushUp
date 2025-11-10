import { sendErrorMessage, sendSuccessMessage } from "../../redux/actions/messageActions"



export const copyToClipboard = (dispatch: any, textToCopy: string,
    successMessage = 'Copied to clipboard',
    errorMessage = 'Cannot be copied to clipboard') => {
try {
if (navigator.clipboard) {
// For most modern browsers
navigator.clipboard.writeText(textToCopy)
.then(
() => sendSuccessMessage(dispatch, successMessage),
() => sendErrorMessage(dispatch, errorMessage)
)
} else {
// For old browsers and iOS
const copyTextArea = document.createElement('textarea')
copyTextArea.value = textToCopy
document.body.appendChild(copyTextArea)
copyTextArea.select()
document.execCommand('copy')
document.body.removeChild(copyTextArea)
sendSuccessMessage(dispatch, successMessage)
}
} catch (e) {
// console.log('Failed to copy to clipboard', e)
sendErrorMessage(dispatch, errorMessage)
}
}
