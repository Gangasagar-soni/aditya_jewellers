import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { get } from "../lib/api";
import CategoryGrid from "../components/CategoryGrid";
import ProductGrid, { ProductSkeleton } from "../components/ProductGrid";
export default function Home() {
  let cat = useQuery({
    queryKey: ["categories"],
    queryFn: () => get("/categories"),
  });
  let products = useQuery({
    queryKey: ["featured"],
    queryFn: () => get("/jewellery", { limit: 4 }),
  });
  let all = cat.data?.categories || [];
  return (
    <>
      <Helmet>
        <title>Aditya Jewellers | Fine Indian Jewellery</title>
        <meta
          name="description"
          content="Explore our gold and silver jewellery collection."
        />
      </Helmet>
      <section className="hero">
        <div className="velvet" />
        <div className="gold-line one" />
        <div className="gold-line two" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-copy"
        >
          <p className="eyebrow">Since 2025 · 238, Subham Nagar, Hingna Road, Nagpur,Maharashtra</p>
          <h1>
            Crafted to become
            <br />
            <i>an heirloom.</i>
          </h1>
          <p>
            Exceptional gold and silver jewellery, selected for life’s most
            cherished occasions.
          </p>
          <p className="founders">
            <span>Founded by</span>
            Bholaprasad Soni &amp; Sagar Soni
          </p>
          <Link className="button" to="/catalogue">
            Explore the collection
          </Link>
        </motion.div>
        <div
          className="hero-model"
          aria-label="Luxury jewellery editorial artwork"
        >
          <span>ADITYA</span>
          <i>
            Jewellery is poetry
            <br />
            in precious metal.
          </i>
        </div>
      </section>
      <CategoryGrid
        title="Gold"
        categories={all.filter((c) => c.parentGroup === "Gold")}
      />
      <CategoryGrid
        title="Silver"
        categories={all.filter((c) => c.parentGroup === "Silver")}
      />
      <section className="section featured">
        <div className="section-head row">
          <div>
            <p className="eyebrow">Signature pieces</p>
            <h2>Latest arrivals</h2>
          </div>
          <Link to="/catalogue">View all →</Link>
        </div>
        {products.isLoading ? (
          <ProductSkeleton />
        ) : (
          <ProductGrid items={products.data?.items} />
        )}
      </section>
    </>
  );
}
