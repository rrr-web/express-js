import e, { type Response, type Request } from "express";
import type { ApiResponse } from "../types/apiResponse.ts";

interface Product {
  id: string;
  name: string;
  price: number;
}

export type updateProduct = Omit<Product, "id">;

const dataProduct: Product[] = [
  {
    id: "P1",
    name: "Lenovo ThinkPad L420",
    price: 3500000,
  },
  {
    id: "P2",
    name: "ASUS Zenbook",
    price: 100000,
  },
  {
    id: "P3",
    name: "Macbook",
    price: 35000000,
  },
];

export const getProduct = (req: Request, res: Response) => {
  const response: ApiResponse<Product[]> = {
    success: true,
    message: "succes get data product",
    data: dataProduct,
  };

  res.status(200).json(response);
};

export const postProduct = (req: Request, res: Response) => {
  const { name, price } = req.body;

  if (!name || !price) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "Gagal menambahkan data produk",
      error: "Harap masukan data nama barang dan harga",
    };

    res.status(400).json(errorResponse);
    return;
  }

  const newProduct: Product = {
    id: `P-${Date.now()}`,
    name,
    price: Number(price),
  };

  const response: ApiResponse<Product[]> = {
    success: true,
    message: "succes create new product",
    data: [...dataProduct, newProduct],
  };

  res.status(201).json(response);
};

export const getProductById = (req: Request, res: Response) => {
  const { id } = req.params;

  const productById = dataProduct.find((e) => e.id === id);

  if (!productById) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "Gagal mengambil data produk",
      error: "Data produk tidak ditemukan",
    };
    res.status(404).json(errorResponse);
    return;
  }

  const response: ApiResponse<Product> = {
    success: true,
    message: "success get data by id",
    data: productById,
  };

  res.status(200).json(response);
};

export const putProductById = (req: Request, res: Response): void => {
  const { id } = req.params;
  const { name, price } = req.body;

  const indexProduct = dataProduct.findIndex((e) => e.id === id);

  if (indexProduct === -1) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "gagal mengubah data product",
      error: "product tidak ditemukan",
    };
    res.status(400).json(errorResponse);
    return;
  }

  if (!name || !price) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "Gagal menambahkan data produk",
      error: "Harap masukan data nama barang dan harga",
    };

    res.status(400).json(errorResponse);
    return;
  }

  const newProduct: Product = {
    id: String(id),
    name,
    price,
  };

  dataProduct[indexProduct] = newProduct;

  const response: ApiResponse<Product> = {
    success: true,
    message: "berhasil mengubah data product",
    data: newProduct,
  };

  res.status(200).json(response);
};

export const patchProductById = (req: Request, res: Response): void => {
  const { id } = req.params;
  const { name, price } = req.body;

  const indexProduct = dataProduct.findIndex((e) => e.id === id);

  if (indexProduct === -1) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "Gagal mengubah data product",
      error: "data produk tidak ditemukan",
    };

    res.status(400).json(errorResponse);
  }

  const oldProduct = dataProduct[indexProduct];
  const newProduct: updateProduct = {
    name,
    price,
  } 

  const updateProduct: Product = {
    ...oldProduct,
    ...newProduct,
  };

  const response: ApiResponse<Product> = {
    success: true,
    message: "berhasil mengubah data",
    data: updateProduct,
  };

  res.status(201).json(response);
};

export const deleteById = (req: Request, res: Response): void => {
  const { id } = req.params;

  const indexProduct = dataProduct.findIndex((e) => e.id === id);

  if (indexProduct === -1) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      message: "gagal menghapus data",
      error: "id product tidak ditemukan",
    };

    res.status(400).json(errorResponse);
  }

  dataProduct.splice(indexProduct, 1);

  const response: ApiResponse<Product> = {
    success: true,
    message: "data berhasil dihapus",
  };

  res.status(200).json(response);
};
