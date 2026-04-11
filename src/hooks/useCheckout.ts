import { useEffect } from "react";

export function useCheckout(id: string) {
  useEffect(() => {
    async function createOrder() {
      const token = localStorage.getItem("token");
      if (!token) {
        return;
      }

      const res = await fetch(`/api/order?productId=${id}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      window.location.href = data.url;
    }

    createOrder();
  }, []);
}
