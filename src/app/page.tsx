import SearchBar from "@/components/ui/SearchBar";
import styles from "./Page.module.css";
import { listProducts } from "@/services/product.services";
import ProductCard from "@/components/ui/ProductCard";

type Product = {
  objectID: string;
  name: string;
  price: number;
};

export default async function Home() {
  const hits = (await listProducts("", 0, 4)) as Product[];

  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <h1 className={styles.title}>El mejor e-commerce</h1>
        <SearchBar />
      </section>

      <section className={styles.featured}>
        <h2 className={styles.featuredTitle}>Productos destacados</h2>
        <div className={styles.featuredList}>
          {hits.map((e) => (
            <ProductCard
              key={e.objectID}
              id={e.objectID}
              title={e.name}
              price={e.price}
            />
          ))}
        </div>
      </section>
    </main>
  );
}