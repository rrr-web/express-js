import { type Request, type Response } from "express";
import type { ApiResponse } from "../types/apiResponse.ts";
import { AppError } from "../utils/appError.ts";

interface User {
  id: string;
  userName: string;
  email: string;
  role: string;
}

export type UpdateUserDto = Partial<Omit<User, "id">>;

const data: User[] = [
  { id: "U1", userName: "budi123", email: "budi@gmail.com", role: "member" },
  { id: "U2", userName: "panjul", email: "panjul@gmail.com", role: "admin" },
  { id: "U3", userName: "gerij", email: "gerij@gmail.com", role: "admin" },
  { id: "U4", userName: "kokoas", email: "kokoas@gmail.com", role: "member" },
  { id: "U5", userName: "ooiaisj", email: "ooiaisj@gmail.com", role: "member" },
];

export const usersGet = (req: Request, res: Response): void => {
  const successResponse: ApiResponse<User[]> = {
    success: true,
    message: "berhasil mengambil data user",
    data: data,
  };

  res.status(200).json(successResponse);
};

export const usersPost = (req: Request, res: Response): void => {
  const { userName, email, role } = req.body;

  if (!userName || !role || !email) {
    throw new AppError(`username, email dan role wajib diisi`, 400);
  }

  const newUser: User = {
    id: `${Date.now()}`,
    userName,
    email,
    role,
  };

  const successResponse: ApiResponse<User> = {
    success: true,
    message: "berhasil menambahkan data user",
    data: newUser,
  };

  res.status(201).json(successResponse);
};

export const getUserById = (req: Request, res: Response): void => {
  const { id } = req.params;

  const indexUser = data.findIndex((user) => user.id === id);

  if (indexUser === -1) {
    throw new AppError(`user id ${id} tidak di temukan`, 404);
  }

  const userData = data[indexUser];

  const successResponse: ApiResponse<User> = {
    success: true,
    message: "berhasil mengambil data user",
    data: userData,
  };

  res.status(200).json(successResponse);
};

export const replaceUser = (req: Request, res: Response): void => {
  const { id } = req.params;
  const { userName, role, email } = req.body;

  if (!userName || !role || !email) {
    throw new AppError(`username, role dan email wajib diisi!`, 400);
  }

  const indexUser = data.findIndex((user) => user.id === id);
  if (indexUser === -1) {
    throw new AppError(`user dengan id ${id} tidak ditemukan`, 404);
  }

  const newUser: User = {
    id: String(id),
    email,
    role,
    userName,
  };

  data[indexUser] = newUser;

  const successResponse: ApiResponse<User> = {
    success: true,
    message: "berhasil mengubah data user",
    data: newUser,
  };

  res.status(200).json(successResponse);
};

export const patchUserById = (req: Request, res: Response): void => {
  const { id } = req.params;
  const payload: UpdateUserDto = req.body;

  const indexUser = data.findIndex((user) => user.id === id);

  if (indexUser === -1) {
    throw new AppError(`user id ${id} tidak di temukan`, 404);
  }

  const oldUser = data[indexUser];

  const updateUser: User = {
    ...oldUser,
    ...payload,
  };

  data[indexUser] = updateUser;

  const successResponse: ApiResponse<User> = {
    success: true,
    message: "data user berhasil di ubah",
    data: updateUser,
  };

  res.status(200).json(successResponse);
};

export const deleteUser = (req: Request, res: Response): void => {
  const { id } = req.params;

  const userData = data.findIndex((data) => data.id === id);

  if (userData === -1) {
    throw new AppError(`user id ${id} tidak di temukan`, 404);
  }

  data.splice(userData, 1);
  const successResponse: ApiResponse<null> = {
    success: true,
    message: "berhasil menghapus data user",
  };
  res.status(200).json(successResponse);
};
