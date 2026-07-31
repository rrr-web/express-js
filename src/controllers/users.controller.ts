import { type Request, type Response } from "express";
import type { ApiResponse } from "../types/apiResponse.ts";

interface User {
  id: string;
  name: string;
  role: string;
}

interface UpdateUser {
  name?: string;
  role?: string;
}

const data: User[] = [
  {
    id: "1A",
    name: "Panjul",
    role: "Creator",
  },
  {
    id: "2B",
    name: "Ragil",
    role: "Admin",
  },
  {
    id: "3C",
    name: "Budi",
    role: "User",
  },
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
  const { name, role } = req.body;

  if (!name || !role) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "gagal menambahkan data user",
      error: "nama dan role wajib di isi",
    };
    res.status(400).json(errorResponse);
    return;
  }

  const newUser: User = {
    id: `${Date.now()}`,
    name,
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
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "gagal mengambil data user",
      error: "id user tidak ditemukan",
    };
    res.status(400).json(errorResponse);
    return;
  }

  const userData = data[indexUser];

  const successResponse: ApiResponse<User> = {
    success: true,
    message: "berhasil mengambil data user",
    data: userData,
  };

  res.status(200).json(successResponse);
};

export const putUserById = (req: Request, res: Response): void => {
  const { id } = req.params;
  const { name, role } = req.body;

  const indexUser = data.findIndex((user) => user.id === id);

  if (indexUser === -1) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "gagal mengubah data user",
      error: "user tidak ditemukan",
    };
    res.status(400).json(errorResponse);
    return;
  }
  if (!name || !role) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "gagal mengubah data user",
      error: "nama dan role wajib di isi!",
    };
    res.status(400).json(errorResponse);
    return;
  }

  const oldUser = data[indexUser];

  const body: UpdateUser = req.body;

  const updateUser: User = {
    ...oldUser,
    ...body,
  };

  const successResponse: ApiResponse<User> = {
    success: true,
    message: "berhasil mengubah data user",
    data: updateUser,
  };

  res.status(200).json(successResponse);
};

export const patchUserById = (req: Request, res: Response): void => {
  const { id } = req.params;
  const { name, role } = req.body;

  const indexUser = data.findIndex((user) => user.id === id)

  if (indexUser === -1) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "gagal mengubah data user",
      error: "user tidak ditemukan",
    };
    res.status(400).json(errorResponse);
    return;
  }

  const oldUser = data[indexUser]
  const body: UpdateUser = req.body

  const updateUser: User = {
    ...oldUser,
    ...body
  }

  const successResponse: ApiResponse<User> = {
    success: true,
    message: 'data user berhasil di ubah',
    data: updateUser
  }

  res.status(200).json(successResponse)
};
