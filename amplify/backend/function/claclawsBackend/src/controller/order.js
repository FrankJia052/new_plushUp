// const bundle = require('../model/bundle');

module.exports.create = async (req, res) => {
  try{
    const Order = await order.initialize();
    const result = await bundle.create(Bundle, req.body);
    res.status(200).json({ status: true, payload: result });
  }catch(err){
    res.status(400).json({ status: false, error: err });
  }
}
