import mongoose, { Schema, Document, Model } from "mongoose";
import bcrypt from "bcryptjs";

export interface IPendingUser extends Document {
  username: string;
  email: string;
  password: string;
  verificationCode: string;
  verificationCodeExpires: Date;
  createdAt: Date;
  updatedAt: Date;
}

const PendingUserSchema = new Schema<IPendingUser>(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 8, select: false },
    verificationCode: { type: String, required: true },
    verificationCodeExpires: { type: Date, required: true },
  },
  { timestamps: true },
);

PendingUserSchema.index(
  { verificationCodeExpires: 1 },
  { expireAfterSeconds: 0 },
);

PendingUserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  if (
    this.password.startsWith("$2a$") ||
    this.password.startsWith("$2b$") ||
    this.password.startsWith("$2y$")
  ) {
    return next();
  }

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const PendingUser: Model<IPendingUser> = mongoose.model<IPendingUser>(
  "PendingUser",
  PendingUserSchema,
);

export default PendingUser;
