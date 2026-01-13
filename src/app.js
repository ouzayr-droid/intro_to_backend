import express from "express";

const app = express();                  // création d'une application express

app.use(express.json());

// routes import
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js"

// déclaration de la route
app.use("/api/v1/users", userRouter);
app.use("/api/v1/posts", postRouter);

export default app;
