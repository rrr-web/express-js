import { Router } from "express";
import {
  usersGet,
  usersPost,
} from "../controllers/users.controller.ts";

const usersRoute: Router = Router({
    mergeParams: true
});

usersRoute.get("/", usersGet);
usersRoute.post("/", usersPost);

export default usersRoute;
