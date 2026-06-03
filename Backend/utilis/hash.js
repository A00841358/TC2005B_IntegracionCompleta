import crypto from "crypto";
import { connectDB } from "../utilis/db.js";

const pepper = process.env.PEPPER || "defaultPepper";

export const getSalt = () => {
  return crypto.randomBytes(30).toString("base64url").substring(0, 10);
};

export const hashPassword = (text, salt) => {
  const newMsg = pepper + salt + text;
  const hashing = crypto.createHash("sha512");
  const hash = hashing.update(newMsg).digest("base64url");
  return hash;
};