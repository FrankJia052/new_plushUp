const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const services = require("./services");

const createByObj = async (schemaName, schema, obj, result, preFunc=undefined) => {
    try {
        const model = await services.initialize(schemaName, schema, result, preFunc)
        
        const newObj = {...obj, createAt: new Date()}
        const newData = await model.create(newObj)
        return newData
    } catch (err) {        
        console.log(err)
        throw `createByObj: ${model?.collection?.name}'s ${Object.keys(obj).toString()} error`
    }
}

// id exist or throw err
const findOneById = async (schemaName, schema, id, result, preFunc=undefined) => {
    try {
        const model = await services.initialize(schemaName, schema, result, preFunc)
        const data = await model.findById(id)
        if(!data) {
            throw `findOneById: ${model.collection.name}'s id not exist`
        }
        return data
    } catch (err) {
        throw err
    }
}

const User = require("../schemas/userSchema");
const userSchema = require("../schemas/userSchema");
// return data could be empty if not find
const findOneByObj = async (schemaName, schema, obj, result, preFunc=undefined) => {
    try {
        const model = await services.initialize(schemaName, schema, result, preFunc)
        const data = await model.findOne(obj)
        return data
    } catch (err) {
        throw `findOneByObj: ${model.collection.name}'s ${Object.keys(obj).toString()} error`
    }
}

const findManyByObj = async (schemaName, schema, obj, result, sortRule=undefined) => {
    try {
        let model = undefined
        model = await services.initialize(schemaName, schema, result)

        let data = undefined
        if(!sortRule) {
            data = await model.find(obj)
        } else {
            data = await model.find(obj).sort(sortRule)
        }
        return data
    } catch (err) {
        throw `findManyByObj: ${model.collection.name}'s ${Object.keys(obj).toString()} error`
    }
}

const findAll = async (schemaName, schema, result) => {
    try {
        let model = undefined
        model = await services.initialize(schemaName, schema, result)

        const data = await model.find()

        return data
    } catch (err) {
        throw `findAll: ${model.collection.name}'s error`
    }
}

const updateById = async (schemaName, schema, id, updateData, result, preFunc = undefined) => {
    try {
        if(!id) {
            throw `updateOne: ${schemaName}'s id is not exist`
        }
        if(!updateData) {
            throw `updateOne: no updateData for ${schemaName}`
        }
        let model = undefined
        model = await services.initialize(schemaName, schema, result, preFunc)

        const newUpdateData = {...updateData, updatedAt: new Date()}

        const data = await model.updateOne(
            {_id: id},
            { $set: newUpdateData }
        )
        return data
    } catch (err) {
        throw err
    }
}

const enableById = async (schemaName, schema, id, result) => {
    let data = undefined
    try {
        data = await findOneById(schemaName, schema, id, result)
        if(!data) {
            throw `Enable one: ${schemaName}'s id is not exist`
        }
        if(data.status) {
            throw `Enable one: ${schemaName} already enabled`
        }
        data = await updateById(schemaName, schema, id, {status: true}, result)
        return data
    } catch (err) {
        throw err
    }
}

const disableById = async (schemaName, schema, id, result) => {
    let data = undefined
    try {
        data = await findOneById(schemaName, schema, id, result)
        if(!data) {
            throw `Enable one: ${schemaName}'s id is not exist`
        }
        if(data.status === false) {
            throw `Enable one: ${schemaName} already disabled`
        }
        data = await updateById(schemaName, schema, id, {status: false}, result)
        return data
    } catch (err) {
        throw err
    }
}

const deleteById = async (schemaName, schema, id, result, preFunc=undefined) => {
    try {
        const model = await findOneById(schemaName, schema, id, result, preFunc)
        // const model = await services.initialize(schemaName, schema, result, preFunc)
        // const deleteData = await model.findByIdAndDelete(id)
        if(!model) {
            throw "DeleteById: ID not found"
        }
        await model.deleteOne({})
        return model.toObject()
    } catch (err) {
        throw err
    }
}

// password check, if valid return token
const pwdValidation = async (inputPwd, user) => {
    const res = await bcrypt.compare(inputPwd, user?.password)
    if(!res) {
        throw 'Sign In: Invalid password'
    }
    const token = jwt.sign({ user: user }, process.env.JWT_TOKEN, { expiresIn: "1d" });
    return token
}

// required params, at least one params check
const paramsValidation = (requiredParams, optionalParams=undefined) => {
    if(requiredParams?.length > 0) {
        for(let i = 0; i < requiredParams.length; i++) {
            const key = Object.keys(requiredParams[i])[0]
            if(!requiredParams[i][key]) {
                throw `Missing ${key}`
            }
        }
    }
    if(optionalParams?.length > 0) {
        let flag = false
        let keys = []
        for(let i = 0; i < optionalParams.length; i++) {
            const key = Object.keys(optionalParams[i])[0]
            if(optionalParams[i][key]) {
                keys = keys.push(key)
                flag = true
            }
        }
        if(!flag) {
            throw `required at least one params exist: ${keys.toString()}`
        }
    }
}

// duplicate check: check all the ele in arr, if exist in module, throw error 
const checkDuplicate = async (arr, module) => {
    const filter = await module.findOne({$or: arr})
    if(filter) {
        for(let i = 0; i < arr.length; i++) {
            const key = Object.keys(arr[i])[0]
            if(filter[key] === arr[i][key]) {
                throw `duplicate entry: ${key} - ${arr[i][key]}`
            }
        }
    }
}

module.exports = {
    createByObj,
    findOneById,
    findOneByObj,
    findManyByObj,
    findAll,
    updateById,
    enableById,
    disableById,
    pwdValidation,
    deleteById,
    paramsValidation,
    checkDuplicate,
}