import { mp } from "@/lib/mercadopago";
import { Payment, Preference } from "mercadopago";
import { listProduct } from "./product.services";
import { Order } from "@/models/order";

export async function createOrder(userId: number, productId: string) {
  const product = await listProduct(productId);

  const order = await Order.create({
    userId,
    productId,
  });

  const preference = new Preference(mp);
  const result = await preference.create({
    body: {
      items: [
        {
          id: order.id.toString(),
          title: product.name as string,
          quantity: 1,
          unit_price: product.price as number,
        },
      ],
      external_reference: order.id.toString(),
    },
  });

  return { orderId: order.id, url: result.init_point };
}

export async function getOrders(userId: number) {
  const orders = await Order.findAll({ where: { userId } });

  return orders;
}
export async function getOrder(id: number) {
  const order = await Order.findOne({ where: { id } });

  return order;
}

export async function confirmOrder(paymentId: string) {
  const payment = new Payment(mp);

  const data = await payment.get({ id: paymentId });

  if (data.status !== "approved") {
    throw new Error("El pago fue rechazado");
  }

  const order = await getOrder(Number(data.external_reference));

  await Order.update(
    { status: data.status, mpPaymentId: data.id },
    { where: { id: order?.id } },
  );

  return { message: "Pago realizado" };
}
