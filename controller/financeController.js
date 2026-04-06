import { catchAsyncError } from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { FinanceRecord } from "../models/financeRecordSchema.js";

export const createRecord = catchAsyncError(async (req, res, next) => {
  const { amount, type, category, date, notes } = req.body;
  
  if (!amount || !type || !category) {
    return next(new ErrorHandler("Please provide amount, type, and category!", 400));
  }

  const record = await FinanceRecord.create({
    amount,
    type,
    category,
    date,
    notes,
    addedBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Record Created Successfully!",
    record,
  });
});

export const getRecords = catchAsyncError(async (req, res, next) => {
  const { type, category } = req.query;
  const filter = {};
  if (type) filter.type = type;
  if (category) filter.category = category;

  const records = await FinanceRecord.find(filter).populate("addedBy", "firstName lastName email").sort({ date: -1 });

  res.status(200).json({
    success: true,
    records,
  });
});

export const updateRecord = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  let record = await FinanceRecord.findById(id);
  
  if (!record) {
    return next(new ErrorHandler("Record Not Found!", 404));
  }

  record = await FinanceRecord.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: "Record Updated Successfully!",
    record,
  });
});

export const deleteRecord = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const record = await FinanceRecord.findById(id);
  
  if (!record) {
    return next(new ErrorHandler("Record Not Found!", 404));
  }

  await record.deleteOne();

  res.status(200).json({
    success: true,
    message: "Record Deleted Successfully!",
  });
});
