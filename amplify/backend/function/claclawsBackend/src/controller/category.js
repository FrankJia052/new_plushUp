const Category = require('../schemas/categorySchema');
const Prize = require('../schemas/prizeSchema')
const Result = require('../helper/results');
const {Request, Response} = require('express');

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
module.exports.create = async (req, res) => {
  const result = new Result();
  const { name, type } = req.body;
  try {
    //* check if name exist in same type, if yes, send error
    const existCheck = await Category.findOne({name, type})
    if(existCheck) {
      throw new Error(`Name: ${existCheck.name} is exist in type: ${existCheck.type}`)
    }

    //* save new category to db
    const newCategory = new Category({
      name: name,
      type: type
    });
    const data = await newCategory.save();

    result.setSuccessMessage("Category successfully created!");
    result.setData(data);
    res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}

/**
 * @param {Request} req 
 * @param {Response} res 
 */
module.exports.list = async (req, res) => {
  const result = new Result();
  const { type } = req.query;
  try {
    if(!type) {
      throw "Please add a query type!";
    }
    const categories = await Category.find({ type: type }).sort({createdAt: -1});
    if(!categories || categories?.length === 0) {
      throw `No category found in type: ${type}`
    }
    result.setData(categories);
    result.setMessage(`List of categories ${type ? "with type " + type : ""}`, 200, true);
    res.status(result.code).json(result);
  } catch (err) {     
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
module.exports.getById = async (req, res) => {
  const result = new Result();
  try {
    const category = await Category.findById(req.params.id);
    if(!category) {
      throw "ERROR: Server could not find a category by this id"
    }
    result.setMessage("Category by id", 200, true);
    result.setData(category);
    res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
module.exports.delete = async (req, res) => {
  const result = new Result();
  const { id } = req.params;
  try {
    const data = await Category.findById(id);
    if(!data) {
      throw `ERROR: ${id} is not a valid id`;
    }
    const prizeCount = await Prize.countDocuments({category: id})
    if(prizeCount > 0) {
      throw `Can not delete ${data.name} with associated prize(s)`
    }

    await data.deleteOne()

    result.setSuccessMessage("Category successfully deleted!!!!!!!");
    result.setData(data);
    res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
module.exports.update = async (req, res) => {
  const result = new Result();
  try {
    const { id, name } = req.body;
    if(!id) {
      throw "ERROR: missing id!";
    }

    if(!name) {
      throw "ERROR: missing name!";
    }

    const category = await Category.findById(id);
    if(!category){
      throw "ERROR: Invalid id"
    }

    if(category.name === name) {
      throw "Update failed: no change"
    }

    category.name = name
    category.updatedAt = Date.now()

    category.save()
    
    result.setSuccessMessage("Category updated successfully");
    result.setData(category);
    res.status(result.code).json(result);
  } catch (err) {
    // console.log("err check ===> ", err)
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
module.exports.getByName = async (req, res) => {
  const result = new Result();
  const { name } = req.params;
  try {
    const category = await Category.findOne({ name: name });
    if(!category) {
      throw `ERROR: Server could not find ${name} in our category`;
    }

    result.setMessage(`${name} successfully retrieved`, 200, true);
    result.setData(category);
    res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}