export const serializeProduct = (product) => {
  const doc = product?.toObject ? product.toObject() : product;
  if (!doc) return doc;
  return {
    ...doc,
    id: doc._id?.toString?.() || doc.id,
    category: doc.category?.slug || doc.category?._id?.toString?.() || doc.category,
    categoryName: doc.category?.name,
    seller: doc.seller?._id?.toString?.() || doc.seller,
    soldBy: doc.seller?.name || doc.soldBy || 'Amazon Seller',
    images: (doc.images || []).map((image) => image?.url || image).filter(Boolean),
    description: Array.isArray(doc.description) ? doc.description : String(doc.description || '').split('\n').filter(Boolean)
  };
};

export const serializeProducts = (products = []) => products.map(serializeProduct);
