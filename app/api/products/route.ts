import { productsController } from "@/server/controllers/products.controller";

export const revalidate = 60;
export const GET = productsController.list;
