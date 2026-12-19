import express from "express" ;
import cors from "cors" ;
import "dotenv/config";
import connectDB from "./configs/db.js";
import userRoutes from "./routes/userRouter.js";
import resumeRouter from "./routes/resumeRouter.js";
import aiRouter from "./routes/aiRouter.js";


const app = express();
const PORT = process.env.PORT || 3000;

//DB connection
await connectDB();


app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Server is running");
});
app.use("/api/user", userRoutes);
app.use("/api/resume", resumeRouter);
app.use("/api/ai", aiRouter);






app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
