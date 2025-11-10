const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');
const Result=require("../helper/results")



//  image,
module.exports.create = async (req, res) => {

  try{
    if(req.file){
      let streamUpload = (req) => {
        return new Promise((resolve, reject) => {
          const stream  = cloudinary.uploader.upload_stream((error, result) => {
            if(result){
              resolve(result);
            } else {
              reject(error);
            }
          });
          streamifier.createReadStream(req.file.buffer).pipe(stream)
        })
      }
      async function upload(req){
        const result = await streamUpload(req);
        return result;
      }

      const uploaded = await upload(req);
      try{
        await processPost(uploaded.url);
      } catch(err){
        //If any error, delete the uploaded cludinary image to save space
        await cloudinary.uploader.destroy(uploaded.url.substring(uploaded.url.lastIndexOf('/')+1, uploaded.url.lastIndexOf('.')));
        res.status(400).json({ status: false, error: err });
      }
    }
    else{
      await processPost("");
    }
    async function processPost(imageUrl){
      try{
        req.body.image = imageUrl;
        const Bundle = await bundle.initialize();
        const result = await bundle.create(Bundle, req.body);
        res.status(200).json({ status: true, payload: result });
      }catch(err){
        throw err;
      }
    }
  }catch(err){
    res.status(400).json({ status: false, error: err });
  }
}

module.exports.list = async (req, res) => {
  const resultformat = new Result();

  try{
    const Bundle = await bundle.initialize();
    const bundles = await bundle.list(Bundle);
    resultformat.setSuccessMessage("List of all Bundles")
    resultformat.setData(bundles);
    res.status(resultformat.code).json(resultformat);
  }catch(err){
    resultformat.errorHandler(err,resultformat);
    res.status(resultformat.code).json(resultformat)
  }
}

module.exports.getById = async (req, res) => {
  const resultformat = new Result();

  try{
    const Bundle = await bundle.initialize();
    const bund = await bundle.getById(Bundle, req.params.id);
    resultformat.setSuccessMessage("Bundle Details")
    resultformat.setData(bund);
    res.status(resultformat.code).json(resultformat);
  }catch(err){
    resultformat.errorHandler(err,resultformat);
    res.status(resultformat.code).json(resultformat)
  }
}

module.exports.updatePrice = async (req, res) => {
  const resultformat = new Result();

  try{
    const Bundle = await bundle.initialize();
    const result = await bundle.updatePrice(Bundle, req.body);
    resultformat.setSuccessMessage("Bundle Price Updated ")
    resultformat.setData(bund);
    res.status(resultformat.code).json(resultformat);
  }catch(err){
    resultformat.errorHandler(err,resultformat);
    res.status(resultformat.code).json(resultformat)
  }
}

