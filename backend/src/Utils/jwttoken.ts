

import jwt from "jsonwebtoken";
import crypto from "crypto";

export const generateJWT = (payload: object) => {
    if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET missing");
  }
   const jti = crypto.randomUUID();
    return jwt.sign(
    { ...payload, jti },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );
  
};
