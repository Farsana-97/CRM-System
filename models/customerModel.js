import mongoose from "mongoose";

const customerSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    contact_info:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        enum:["active","inactive"],
        default:"active"
    }
})

const customerModel = mongoose.model("Customer",customerSchema)

export default customerModel;