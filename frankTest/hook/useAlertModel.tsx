import { styled } from "@mui/system"
import { useState } from "react"

const StyledPaymentAlertModal = styled('div')`
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background-color: yellow;
    width: 20vw;
    height: 5rem;
    display: flex;        
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .button {
        width: 50%;
        height: 2rem;
        line-height: 1rem;  
    }
`

const useAlertModel = () => {
    const [show, setShow] = useState(false)

    const openAlert = () => {
        setShow(true)
    }

    const closeAlert = () => {
        setShow(false)
    }

    const alertModel = (message: string | undefined) => {
        return(
            <div>
                {
                    show && (
                        <StyledPaymentAlertModal>
                        <h2>{message}</h2>
                        <button className="button" onClick={() => {closeAlert()}}>OK</button>
                    </StyledPaymentAlertModal>
                    )
                }
            </div>
        )
    }

    return {
        openAlert,
        alertModel
    }

}

export default useAlertModel