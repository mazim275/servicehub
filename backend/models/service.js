import mongoose from "mongoose";

const serviceSchema=new mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String},
    category:{type:String,required:true},
    basePrice:{type:Number,required:true},
    image:{type:String},
    createdby:{type:mongoose.Schema.Types.ObjectId,ref:"User"}



},{timestamps:true});

export default mongoose.model("Service",serviceSchema);