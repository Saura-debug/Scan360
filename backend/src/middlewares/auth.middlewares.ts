import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { redisClient } from "../Config/redis";
import { JwtPayload } from "../Types/jwt.types";


export   const authenticateJWT =  async(req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  
    const decode = jwt.verify(token,process.env.JWT_SECRET!) as JwtPayload;
    if((typeof decode === "string")){
      return res.status(401).json({message:"invalid token playload"})

    }
    
    if(!(decode.jti)){
      return res.status(401).json({message:"jti is not present in the token"});
    }
    const isblacklisted = await  redisClient.get(`bl:${decode.jti}`);
    if(isblacklisted){
      return res.status(401).json({message:"this token is already deleted"});
    }
    (req as any).user = decode;
    next();


}