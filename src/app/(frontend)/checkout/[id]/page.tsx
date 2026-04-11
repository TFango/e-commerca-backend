"use client";

import { useCheckout } from "@/hooks/useCheckout";
import { use, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  useCheckout(id);

  useEffect(() => {
    setTimeout(() => {
      router.push("/thanks");
    }, 3000);
  }, []);
  return (
    <main>
      <p>Redirigiendo...</p>
      <h1>Checkout del producto {id}</h1>
    </main>
  );
}
