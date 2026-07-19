import e, { type Response, type Request } from "express";
import type { ApiResponse } from "../types/apiResponse.ts";

interface Product {
  id: string;
  name: string;
  price: number;
}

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
    const errorResponse:ApiResponse<null> = {
      success: false,
      message: 'Gagal menambahkan data produk',
      error:"Harap masukan data nama barang dan harga"
    }

    res.status(400).json(errorResponse)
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
    data: [...dataProduct, newProduct]
  };

  res.status(201).json(response);
};

export const getProductById = (req: Request, res: Response) => {
  const {id} = req.params
  const productById = dataProduct.find((e) => e.id === id)

  if(!productById){
    const errorResponse:ApiResponse<null> = {
      success: false,
      message: 'Gagal mengambil data produk',
      error: "Data produk tidak ditemukan"
    }

    res.status(404).json(errorResponse)
    return;
  }

  const response: ApiResponse<Product> = {
    success: true,
    message: "success get data by id",
    data: productById
  }

  res.status(200).json(response)
}
