import mongoose from "mongoose";


const caseSchema = mongoose.Schema({
    customer_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Customer",
        required:true
    },
    assigned_to:{ 
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    priority:{ 
        type:String,
        enum:["low", "medium", "high"],
        default:"low" 
    },
    status:{ 
        type:String, 
        enum:["open", "in-progress", "resolved", "closed"],
        default: "open"
    },
    created_at:{
        type: Date,
        default:Date.now 
    }
})

const caseModel = mongoose.model("Case",caseSchema)

export default caseModel;

