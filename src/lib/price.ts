export const finalPrice = (price: number, discount: number) =>
  Math.round(price * (100 - discount)) / 100;

export const cartTotal = (items: { price: number; discount: number; qty: number }[]) =>
  items.reduce((cents, i) => cents + Math.round(finalPrice(i.price, i.discount) * 100) * i.qty, 0) / 100;

export const formatPrice = (n: number) => `$${n.toFixed(2)}`;
