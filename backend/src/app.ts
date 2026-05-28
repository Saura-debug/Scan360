
import express from "express";
import inspectionCreateRoutes from "./routes/inspectionroutecreate";
import inspectionReadRoutes from "./routes/inspectionread";
import authRoutes from "./routes/auth.route";





console.log({host: process.env.DB_NAME});

const app = express();

app.use(express.json()); // parses JSON body give the object directly
app.use(express.urlencoded({ extended: true })); // parses form data
app.use("/axle", inspectionCreateRoutes);
app.use("/axle", inspectionReadRoutes);
app.use("/axle", authRoutes);
app.use("/axle",authRoutes);
app.use("/axle",authRoutes);



export default app;
