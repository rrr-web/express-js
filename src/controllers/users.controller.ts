import { type Request, type Response } from "express";

interface User {
  id: string;
  name: string;
  role: string;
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

export const usersGet = (req: Request, res: Response) => {
  res.status(200).json({
    message: "Data berhasil diambil",
    data: data,
  });
};

export const usersPost = (req: Request, res: Response) => {
  const { name, role } = req.body;

  if (!name || !role) {
    res.status(400).json({
      error: "Nama Wajib di isi",
    });
    return;
  }

  const newUser: User = {
    id: `${Date.now()}`,
    name,
    role,
  };

  res.status(201).json({
    message: "Data berhasil dibuat",
    data: newUser,
  });
};

