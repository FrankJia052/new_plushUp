import { openai } from "../openai";

export const GenerateImageTypes = {
    CURRENTIMAGE: 'currentImage'
}


export const generateImage = () => async (dispatch: any) => {

    console.log(`kkk`)
    try{
        const response = await openai.images.generate({
            prompt: "a white siamese cat",
            n: 1,
            size: "1024x1024",
          });

          console.log(`sss`)
    
  if(response.data.data[0].url){
    console.log(`response.data.data[0].url`, response.data.data[0].url)
       dispatch({type: GenerateImageTypes.CURRENTIMAGE, payload: response.data.data[0].url})
  }

     
    }catch(err){
        console.log(`generate image failed`, err)
    }
 
};

