import { asyncHandler } from "@/server/utils/async-handler";
import { notFound } from "@/server/utils/api-error";
import { listProducts, getProductById } from "@/server/models/product.model";

export const productsController = {
  list: asyncHandler(async () => {
    return await listProducts();
  }),

  getById: asyncHandler(async (_req, { params }) => {
    const product = await getProductById(params.id);
    if (!product) throw notFound();
    return product;
  }),
};
