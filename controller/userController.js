import { catchAsyncError } from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { User } from "../models/userSchema.js";
import { generateToken } from "../utils/jwtToken.js";

export const register = catchAsyncError(async (req, res, next) => {
  const { firstName, lastName, email, password, role } = req.body;
  if (!firstName || !lastName || !email || !password || !role) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }
  const isRegistered = await User.findOne({ email });
  if (isRegistered) {
    return next(new ErrorHandler("User already registered!", 400));
  }
  const user = await User.create({
    firstName,
    lastName,
    email,
    password,
    role,
  });
  res.status(200).json({
    success: true,
    message: "User Registered Successfully!",
    user,
  });
});

export const login = catchAsyncError(async (req, res, next) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new ErrorHandler("Invalid Email Or Password!", 400));
  }
  if (user.status === "Inactive") {
    return next(new ErrorHandler("Your account is currently inactive. Please contact admin.", 403));
  }
  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    return next(new ErrorHandler("Invalid Email Or Password!", 400));
  }
  if (role !== user.role) {
    return next(new ErrorHandler(`User Not Found With This Role!`, 400));
  }
  generateToken(user, "User Logged In Successfully!", 200, res);
});

export const logout = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("financeTrackerToken", "", {
      httpOnly: true,
      expires: new Date(Date.now()),
    })
    .json({
      success: true,
      message: "User Logged Out Successfully!",
    });
});

export const updateUserStatus = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  let user = await User.findById(id);
  if (!user) {
    return next(new ErrorHandler("User not found!", 404));
  }
  user.status = user.status === "Active" ? "Inactive" : "Active";
  await user.save();
  res.status(200).json({
    success: true,
    message: `User status changed to ${user.status}`,
    user,
  });
});
