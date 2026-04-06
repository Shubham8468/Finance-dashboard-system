import mongoose from "mongoose";

const financeRecordSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: [true, "Amount is required!"],
    min: [0, "Amount cannot be negative!"],
  },
  type: {
    type: String,
    required: [true, "Type is required!"],
    enum: ["Income", "Expense"],
  },
  category: {
    type: String,
    required: [true, "Category is required!"],
  },
  date: {
    type: Date,
    default: Date.now,
  },
  notes: {
    type: String,
  },
  addedBy: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
});

export const FinanceRecord = mongoose.model(
  "FinanceRecord",
  financeRecordSchema
);
