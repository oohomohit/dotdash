import mongoose from "mongoose";

const advisorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    clients: [{ type: mongoose.Schema.Types.ObjectId, ref: "Client" }]
  },
  { timestamps: true }
);

export default mongoose.model("Advisor", advisorSchema);
