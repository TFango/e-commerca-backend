import Button from "@/components/ui/Button";
import styles from "./Item.module.css";

export default async function ItemPage({ params }: { params: { id: string } }) {
  const { id } = await params;

  const url = new URL(`/api/products/${id}`, process.env.NEXT_PUBLIC_API_URL);

  const res = await fetch(url);
  const data = await res.json();

  const product = data.product;

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <div className={styles.imagePlaceholder} />
        <div className={styles.info}>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.price}>${product.price}</p>
          <Button href={`/checkout/${id}`} variant="comprar">Comprar</Button>
          {product.description && (
            <p className={styles.description}>Descripción: {product.description}</p>
          )}
        </div>
      </div>
    </main>
  );
}
