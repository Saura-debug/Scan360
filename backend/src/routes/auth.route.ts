import {register,login,userlogout} from "../Controllers/auth.controllers";
import { Router } from "express";
import { authenticateJWT } from "../middlewares/auth.middlewares";

const router = Router();

router.post("/signup", register);
router.post("/login", login);
router.post("/logut",userlogout);
router.get("/profile",authenticateJWT,(req:any,res:any)=>{
    res.status(201).json({message:"you are protected"});
})

export default router;