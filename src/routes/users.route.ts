import { Router } from "express";
import {
  getUserById,
  patchUserById,
  putUserById,
  usersGet,
  usersPost,
} from "../controllers/users.controller.ts";

const usersRoute: Router = Router();

usersRoute.get("/", usersGet);
usersRoute.post("/", usersPost);
usersRoute.get("/:id", getUserById);
usersRoute.put("/:id", putUserById);
usersRoute.patch("/:id", patchUserById);

export default usersRoute;
