import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { categories, filterProducts, meta, money } from "@/features/store/catalog";
import { ProductCard } from "@/features/store/ui";
export const Route = createFileRoute("/collections/$category")({
  validateSearch: (s: Record<string, unknown>): { sort?: string } =>
    typeof s["sort"] === "string" ? { sort: s["sort"] } : {},
  head: ({ params }) =>
    meta(
      params.category === "all"
        ? "The everyday collection"
        : `${params.category.charAt(0).toUpperCase()}${params.category.slice(1)}`,
      "Explore VANTA essentials. Filter by size, color, and price to find your everyday rotation.",
    ),
  component: Collection,
});
function Collection() {
  const { category } = Route.useParams();
  const search = Route.useSearch();
  const [sort, setSort] = useState(search.sort ?? "featured");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState(200);
  const result = filterProducts(category, "", size, color, price, sort);
  return (
    <div className="collection-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / Collection
      </div>
      <div className="collection-heading">
        <div>
          <p className="eyebrow">CONSIDERED ESSENTIALS</p>
          <h1>
            {category === "all"
              ? "The everyday collection"
              : category.charAt(0).toUpperCase() + category.slice(1)}
          </h1>
          <p>
            Relaxed silhouettes. Honest materials. The pieces that make getting dressed feel
            effortless.
          </p>
        </div>
        <span>{result.length} pieces</span>
      </div>
      <nav className="category-nav">
        {categories.map((c) => (
          <Link key={c} to="/collections/$category" params={{ category: c }}>
            {c === "all" ? "Shop all" : c}
          </Link>
        ))}
      </nav>
      <div className="catalog-layout">
        <aside className="filters">
          <label>
            Size
            <select aria-label="Filter size" value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">All sizes</option>
              {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Color
            <select
              aria-label="Filter color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            >
              <option value="">All colors</option>
              {["Chalk", "Black", "Charcoal", "Stone"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Price up to {money(price)}
            <input
              type="range"
              aria-label="Maximum price"
              min={40}
              max={200}
              step={2}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </label>
          <Button
            variant="link"
            onClick={() => {
              setSize("");
              setColor("");
              setPrice(200);
            }}
          >
            Clear filters
          </Button>
        </aside>
        <div>
          <div className="filter-top">
            <span>{result.length} products</span>
            <label>
              Sort by{" "}
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>
          {result.length ? (
            <div className="product-grid">
              {result.map((p) => (
                <ProductCard key={p.id} product={p} activeColor={color} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h2>No pieces match these filters.</h2>
              <p>Try a different color or increase your price range.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
