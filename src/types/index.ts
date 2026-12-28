export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
};

export type CartItemData = {
  product: Product;
  quantity: number;
};
