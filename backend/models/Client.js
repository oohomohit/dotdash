import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    advisor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Advisor",
      required: true
    },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    netWorth: { type: Number, required: true },
    category: { type: String, enum: ["HNI", "UHNI"], required: true },
    primaryAssetClass: { type: String, required: true },
    interests: [{ type: String }],
    onboardingDate: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Client", clientSchema);
