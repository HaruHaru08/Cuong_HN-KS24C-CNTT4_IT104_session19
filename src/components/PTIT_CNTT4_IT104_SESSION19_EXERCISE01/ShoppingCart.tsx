// import React from 'react'

import { useMemo } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};
export default function ShoppingCart() {
  const cartItems: Product[] = [
    { id: 1, name: "San pham A", price: 100000, quantity: 2 },
    { id: 2, name: "San pham B", price: 200000, quantity: 1 },
    { id: 3, name: "San pham c", price: 300000, quantity: 1 },
    { id: 4, name: "San pham D", price: 400000, quantity: 1 },
  ];
  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);
  return (
    <div>
      {cartItems.map((cartItems, index) => {
        return (
          <li key={index}>
            {cartItems.name}-{cartItems.price}-{cartItems.quantity}
          </li>
        );
      })}
      <p>Tong tien: {total.toLocaleString("VN-vn") + "VND"}</p>
    </div>
  );
}
