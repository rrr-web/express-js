import express, { type Express, type Request, type Response } from "express";
import { logApp } from "./middlewares/logger.middleware.ts";
import usersRoute from "./routes/users.route.ts";
import productRoute from "./routes/products.route.ts";
import { validateApiKey } from "./middlewares/auth.middleware.ts";
import { globalErrorHandler } from "./middlewares/error.middleware.ts";

const app: Express = express();

app.use(express.json());
app.use(logApp);
app.use(validateApiKey);


/** User */
app.use("/api/users", usersRoute);

/** Product */
app.use("/api/products", productRoute);


app.get("/", (req: Request, res: Response) => {
  res.send("hello world");
});

app.use(globalErrorHandler)

app.listen(3000);
