import mongoose from "mongoose";
import { ROLES } from "../middlewares/rbac.js";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    birthDate: { type: Date, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: [ROLES.USER, ROLES.ADMIN], default: ROLES.USER }
  },
  { timestamps: true }
);

const User = mongoose.models.user || mongoose.model("User", userSchema);
export default User;
