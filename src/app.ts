import express, { type Express, type Request, type Response } from "express";
import { logApp } from "./middlewares/logger.middleware.ts";
import usersRoute from "./routes/users.route.ts";
import productRoute from "./routes/products.route.ts";

const app: Express = express();

app.use(express.json());
app.use(logApp);

/** User */
app.use("/api/users", usersRoute);

/** Product */
app.use("/api/products", productRoute);

app.get("/", (req: Request, res: Response) => {
  res.send("hello world");
});

app.listen(3000);
