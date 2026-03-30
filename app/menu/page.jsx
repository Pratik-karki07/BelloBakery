"use client";

import { useMemo } from "react";

export default function Home() {
  const bakeditems = useMemo(
    () => [
      { id: "chocolate-cake", name: "Chocolate Cake", description: "Rich cocoa sponge", price: 1200 },
      { id: "donut", name: "Donut", description: "Glazed classic", price: 150 },
      { id: "cupcake", name: "Cupcake", description: "Vanilla with buttercream", price: 250 },
    ],
    [],
  );

  return (
    <main style={{ padding: 20 }} className=" mt-22 min-h-screen">
      <h1>Menu</h1>

      <ul>
        {bakeditems.map((p) => (
          <li key={p.id}>
            {p.name} — {p.description} — Price {p.price}
          </li>
        ))}
      </ul>
    </main>
  );
}