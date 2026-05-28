
import { Request, Response } from "express";
import { registerUser,loginUser,logout } from "../Services/auth.service";
export const register = async (req: Request, res: Response) => {
   
  const user = await registerUser(req.body.username,req.body.email,req.body.password);
 
  res.status(201).json({
    message: "User registered",
    user,
  });
};
export const login = async (req: Request, res: Response) => {
  const token = await loginUser(req.body.email, req.body.password);

  res.json({ token });
};
export const userlogout = async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(400).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  await logout(token);

  return res.json({ message: "Logged out successfully" });
};


