// src/api/api.ts
export const getProducts = async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
};

export const createCheckoutSession = async (items: any[]) => {
  const res = await fetch("http://localhost:5000/checkout/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });
  if (!res.ok) throw new Error("Failed to create checkout session");
  return res.json();
};
