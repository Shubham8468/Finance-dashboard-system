import { catchAsyncError } from "../middlewares/catchAsyncError.js";
import { FinanceRecord } from "../models/financeRecordSchema.js";

export const getDashboardSummary = catchAsyncError(async (req, res, next) => {
  // Aggregate total income and expenses
  const totals = await FinanceRecord.aggregate([
    {
      $group: {
        _id: "$type",
        totalAmount: { $sum: "$amount" },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpense = 0;
  
  totals.forEach((t) => {
    if (t._id === "Income") totalIncome = t.totalAmount;
    if (t._id === "Expense") totalExpense = t.totalAmount;
  });

  const netBalance = totalIncome - totalExpense;

  // Aggregate category-wise totals
  const categoryTotals = await FinanceRecord.aggregate([
    {
      $group: {
        _id: "$category",
        totalAmount: { $sum: "$amount" },
        type: { $first: "$type" },
      },
    },
  ]);

  // Fetch recent activities
  const recentActivities = await FinanceRecord.find()
    .sort({ date: -1 })
    .limit(5)
    .populate("addedBy", "firstName lastName");

  res.status(200).json({
    success: true,
    summary: {
      totalIncome,
      totalExpense,
      netBalance,
    },
    categoryTotals,
    recentActivities,
  });
});
