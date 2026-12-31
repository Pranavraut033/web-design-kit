"use client";
import { useEffect, useState } from "react";

export default function PricingPage() {
  const [plans, setPlans] = useState<{ name: string; price: string; desc: string }[]>([]);
  useEffect(() => {
    setPlans([
      { name: "Home Brewer", price: "Free", desc: "Log up to 10 batches, recipe scaling, ABV calculator." },
      { name: "Craft", price: "$6/mo", desc: "Unlimited batches, fermentation charts, Tilt hydrometer sync." },
      { name: "Brewery", price: "$49/mo", desc: "5 seats, inventory, TTB-ready production reports." },
    ]);
  }, []);
  return (
    <main>
      <div className="title">Plans</div>
      {plans.map((p) => (
        <div key={p.name}>
          <span>{p.name}</span> <span>{p.price}</span>
          <p>{p.desc}</p>
        </div>
      ))}
    </main>
  );
}
