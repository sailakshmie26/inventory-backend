import inventory from '../models/inventoryData.js'

export const validateItem = (req,res,next) => {
    const {name, category} = req.body

    if(!name || !category){
        return res.status(400).json({
            success:false,
            message:"Name & Category are required."
        })
    }

    next()
}
