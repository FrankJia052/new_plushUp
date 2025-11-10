import { useDispatch } from "react-redux";
import { generateImage } from "../redux/actions/imageGenerateActions"


const ImageGenerate = () => {

    const dispatch = useDispatch();

return (
    <div>
        <button onClick={() => generateImage()(dispatch)}>
            generate image
        </button>

        {/* <Image
                            src={params.row.image}
                            width={800}
                            height={1200}
                            alt="Picture of the prize"
                        /> */}

    </div>
)
}


export default ImageGenerate


