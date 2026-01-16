"use client";

import React, { useMemo, useState } from "react";
import Button from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Fresh Beef",
      price: 12.99,
      quantity: 1,
    },
    {
      id: 2,
      name: "Fresh Fish",
      price: 9.49,
      quantity: 2,
    },
  ]);

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const updateQuantity = (id, delta) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  // ✅ Function to add multiple items at once
  const addMultipleItems = (newItems) => {
    setCartItems((items) => {
      const updatedItems = [...items];

      newItems.forEach((newItem) => {
        const existingItem = updatedItems.find(item => item.id === newItem.id);
        if (existingItem) {
          existingItem.quantity += newItem.quantity;
        } else {
          updatedItems.push({ ...newItem });
        }
      });

      return updatedItems;
    });
  };

  // ✅ Function to add single item to cart
  const addToCart = (itemToAdd) => {
    setCartItems((items) => {
      const existingItem = items.find(item => item.id === itemToAdd.id);
      if (existingItem) {
        return items.map(item =>
          item.id === itemToAdd.id
            ? { ...item, quantity: item.quantity + itemToAdd.quantity }
            : item
        );
      } else {
        return [...items, { ...itemToAdd }];
      }
    });
  };

  // Example products (you can replace or fetch these dynamically)
  const products = [
    { id: 1, name: "Fresh Beef", price: 12.99 },
    { id: 2, name: "Fresh Fish", price: 9.49 },
    { id: 3, name: "Chicken Breast", price: 8.99 },
    { id: 4, name: "Salmon Fillet", price: 14.49 },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="text-3xl font-semibold mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items Section */}
          <div className="lg:col-span-2 space-y-4">

            {/* ✅ Add Multiple Items Button */}
            <Button
              className="mb-4"
              onClick={() =>
                addMultipleItems([
                  { id: 3, name: "Chicken Breast", price: 8.99, quantity: 2 },
                  { id: 4, name: "Salmon Fillet", price: 14.49, quantity: 1 },
                ])
              }
            >
              Add Multiple Items
            </Button>

            {cartItems.length === 0 && (
              <p className="text-white/60">Your cart is empty.</p>
            )}

            {cartItems.map((item) => (
              <Card
                key={item.id}
                className="bg-white/5 border border-white/10"
              >
                <CardContent className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <h2 className="font-medium">{item.name}</h2>
                    <p className="text-sm text-white/60">
                      £{item.price.toFixed(2)}
                    </p>

                    <div className="flex items-center gap-2 mt-3">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        −
                      </Button>

                      <span className="min-w-[24px] text-center">
                        {item.quantity}
                      </span>

                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-medium">
                      £{(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="mt-2 text-sm text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Products Section with Add to Cart Buttons */}
          <div className="space-y-4">
            {products.map((product) => (
              <Card key={product.id} className="bg-white/5 border border-white/10">
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <h2 className="font-medium">{product.name}</h2>
                    <p className="text-sm text-white/60">
                      £{product.price.toFixed(2)}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => addToCart({ ...product, quantity: 1 })}
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Summary */}
          <Card className="bg-white/5 border border-white/10 h-fit mt-6 lg:mt-0">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

              <div className="flex justify-between text-sm mb-3 text-white/70">
                <span>Subtotal</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm mb-3 text-white/70">
                <span>Shipping</span>
                <span>£0.00</span>
              </div>

              <div className="border-t border-white/10 my-4" />

              <div className="flex justify-between text-lg font-semibold mb-6">
                <span>Total</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>

              <Button className="w-full">Proceed to Checkout</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-8 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-white/60">
          © {new Date().getFullYear()} Usman’s Meat & Fish Shop — 78 High Street,
          Ashford, Kent
        </div>
      </footer>
    </div>
  );
}