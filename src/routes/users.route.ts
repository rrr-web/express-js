import { Router } from "express";
import {
  getUserById,
  usersGet,
  usersPost,
} from "../controllers/users.controller.ts";

const usersRoute: Router = Router();

usersRoute.get("/", usersGet);
usersRoute.post("/", usersPost);
usersRoute.get("/:id", getUserById);

export default usersRoute;
