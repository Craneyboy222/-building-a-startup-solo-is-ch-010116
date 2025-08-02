/* Product model */

// No Product model defined in the specification. Provided sample implementation for extensibility.

import prisma from '../lib/database';

export const findProductById = async (id: number) => {
  return await prisma.product.findUnique({
    where: { id },
  });
};

export const createProduct = async (title: string, description: string, price: number) => {
  return await prisma.product.create({
    data: {
      title,
      description,
      price,
    },
  });
};

// Note: Product model's schema isn't defined in the schema.prisma as it's not part of the specification.
