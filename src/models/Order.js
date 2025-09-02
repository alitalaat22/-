import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  worker: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  address: { type: String, required: true },
  status: { type: String, enum: ["pending", "accepted", "in-progress", "completed", "canceled"], default: "pending" },
  scheduledTime: Date,
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
