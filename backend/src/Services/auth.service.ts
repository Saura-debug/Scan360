import { randomUUID } from "node:crypto";
import { createUser, findUserByEmail } from "../models/users.model";
import { hashPassword,comparePassword } from "../Utils/hash";
import { generateJWT } from "../Utils/jwttoken";
import { JwtPayload } from "jsonwebtoken";
import { redisClient } from "../Config/redis";
import  jwt  from "jsonwebtoken";
import { Request,Response } from "express";

export const registerUser = async (username : string , email: string, password: string) => {
  const existing = await findUserByEmail(email);
  if (existing) throw new Error("User already exists");
const passwordHash = await hashPassword(password);
const user = await createUser(username,email,passwordHash);
return user; 
};

export const loginUser = async(email: string, password: string) => {
  const user = await findUserByEmail(email);
  if (!user) throw new Error("Invalid credentials");
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");
  const token = generateJWT({ userid: user.userid, email: user.email});
  return token;
}
export const logout = async(token:string)=>{
  
 
  const decode = jwt.verify(token,process.env.JWT_SECRET!) as JwtPayload
  const now = Math.floor(Date.now()/1000);
  
  const ttl = decode.exp!-now; 
  if(ttl>0){
   await redisClient.set(
    `bl:${decode.jti}`,
    "true",
    "EX",
    ttl
   )
  }
}
