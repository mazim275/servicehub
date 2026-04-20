import mongoose from "mongoose";

const providerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    serviceCategory: { type: String, required: true },
  },
  { timestamps: true }
);


const Provider =
  mongoose.models.Provider ||
  mongoose.model("Provider", providerSchema);

export default Provider;
