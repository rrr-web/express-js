import { Router } from "express";
import {
  deleteUser,
  getUserById,
  patchUserById,
  replaceUser,
  usersGet,
  usersPost,
} from "../controllers/users.controller.ts";

const usersRoute: Router = Router();

usersRoute.get("/", usersGet);
usersRoute.post("/", usersPost);
usersRoute.get("/:id", getUserById);
usersRoute.put("/:id", replaceUser);
usersRoute.patch("/:id", patchUserById);
usersRoute.delete("/:id", deleteUser);

export default usersRoute;
