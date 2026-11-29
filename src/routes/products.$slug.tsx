import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, images, money, meta, productImageForColor } from "@/features/store/catalog";
import { useBag } from "@/features/store/bag";
import { Modal, ProductCard } from "@/features/store/ui";
export const Route = createFileRoute("/products/$slug")({
  validateSearch: (s: Record<string, unknown>): { color?: string } =>
    typeof s["color"] === "string" ? { color: s["color"] } : {},
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) =>
    meta(
      loaderData?.name ?? "Product unavailable",
      loaderData?.description ?? "Explore the VANTA collection.",
      loaderData?.image,
    ),
  component: ProductPage,
});
function ProductPage() {
  const p = Route.useLoaderData();
  const search = Route.useSearch();
  return <ProductDetail key={p.id} product={p} initialColor={search.color} />;
}
function ProductDetail({
  product: p,
  initialColor,
}: {
  product: ReturnType<typeof Route.useLoaderData>;
  initialColor?: string | undefined;
}) {
  const resolvedInitialColor =
    initialColor && p.colors.includes(initialColor) ? initialColor : (p.colors[0] ?? "");
  const bag = useBag();
  const [color, setColor] = useState(resolvedInitialColor);
  const [size, setSize] = useState("");
  const [q, setQ] = useState(1);
  const [guide, setGuide] = useState(false);
  const [photo, setPhoto] = useState(() => productImageForColor(p, resolvedInitialColor));
  const [error, setError] = useState(false);
  const colorPhoto = productImageForColor(p, color);
  return (
    <>
      <div className="product-page">
        <div className="breadcrumb">
          <Link to="/collections/$category" params={{ category: "all" }}>
            Shop
          </Link>{" "}
          /{" "}
          <Link to="/collections/$category" params={{ category: p.category }}>
            {p.category}
          </Link>{" "}
          / {p.name}
        </div>
        <div className="product-detail">
          <div>
            <img className="gallery-main" src={photo} alt={`${p.name} — ${color}`} />
            <div className="gallery-thumbs">
              {[colorPhoto, images.detail, images.lifestyle].map((img, i) => (
                <Button
                  key={`${i}-${img}`}
                  variant="ghost"
                  aria-label={`View image ${i + 1}`}
                  onClick={() => setPhoto(img)}
                >
                  <img
                    src={img}
                    alt={
                      i === 0
                        ? `${p.name} in ${color}`
                        : i === 1
                          ? "Fabric detail"
                          : "Lifestyle campaign"
                    }
                  />
                </Button>
              ))}
            </div>
          </div>
          <div className="product-info">
            <p className="eyebrow">VANTA / {p.category}</p>
            <h1>{p.name}</h1>
            <p className="product-price">{money(p.price)}</p>
            <p className="product-description">{p.description}</p>
            <div className="option-label">Color — {color}</div>
            <div className="color-options">
              {p.colors.map((c) => (
                <Button
                  key={c}
                  className={color === c ? "selected" : ""}
                  variant="outline"
                  aria-label={`Select ${c}`}
                  aria-pressed={color === c}
                  onClick={() => {
                    setColor(c);
                    setPhoto(productImageForColor(p, c));
                  }}
                >
                  <span className={`swatch swatch-${c.toLowerCase()}`} />
                </Button>
              ))}
            </div>
            <div className="option-label">
              <span>Size {size && `— ${size}`}</span>
              <Button variant="link" onClick={() => setGuide(true)}>
                Size guide
              </Button>
            </div>
            <div className="size-options">
              {p.sizes.map((s) => (
                <Button
                  variant="outline"
                  className={size === s ? "selected" : ""}
                  key={s}
                  aria-pressed={size === s}
                  onClick={() => {
                    setSize(s);
                    setError(false);
                  }}
                >
                  {s}
                </Button>
              ))}
            </div>
            {error && (
              <p className="error-text" role="alert">
                Please select a size before adding to your bag.
              </p>
            )}
            <div className="purchase-row">
              <div className="quantity">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Decrease quantity"
                  onClick={() => setQ(Math.max(1, q - 1))}
                >
                  <Minus />
                </Button>
                <span>{q}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Increase quantity"
                  onClick={() => setQ(q + 1)}
                >
                  <Plus />
                </Button>
              </div>
              <Button
                className="full-button"
                onClick={() => {
                  if (!size) {
                    setError(true);
                    return;
                  }
                  bag.add({ productId: p.id, color, size, quantity: q });
                }}
              >
                Add to bag <ArrowRight />
              </Button>
            </div>
            <p className="fine-print">Complimentary US shipping on orders $150+.</p>
            <details open>
              <summary>Details & fit</summary>
              <p>
                Relaxed, everyday fit. Take your usual size for an oversized silhouette, or size
                down for a closer fit. Clean finishing and reinforced seams.
              </p>
            </details>
            <details>
              <summary>Materials & care</summary>
              <p>
                {p.material} Machine wash cold with like colors. Lay flat to dry. Do not bleach.
              </p>
            </details>
            <details>
              <summary>Shipping & returns</summary>
              <p>
                US standard delivery in 3–7 business days. Returns accepted within 30 days of
                delivery for unworn items with tags.{" "}
                <Link className="text-link" to="/pages/$page" params={{ page: "returns-policy" }}>
                  Full returns policy
                </Link>
              </p>
            </details>
          </div>
        </div>
      </div>
      <section className="page-section">
        <div className="section-heading">
          <h2>Complete the everyday.</h2>
        </div>
        <div className="product-grid">
          {products
            .filter((x) => x.id !== p.id)
            .slice(0, 4)
            .map((x) => (
              <ProductCard key={x.id} product={x} />
            ))}
        </div>
      </section>
      {guide && (
        <Modal title="Find your fit" onClose={() => setGuide(false)}>
          <p className="muted">Body measurements in inches. Unisex relaxed fit.</p>
          <table className="size-table">
            <thead>
              <tr>
                <th>Size</th>
                <th>Chest</th>
                <th>Waist</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["XS", "32–34", "26–28"],
                ["S", "35–37", "29–30"],
                ["M", "38–40", "31–33"],
                ["L", "41–43", "34–36"],
                ["XL", "44–46", "37–39"],
                ["XXL", "47–49", "40–42"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((v) => (
                    <td key={v}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted">
            Between sizes? Size down for a closer fit, or up for a roomier silhouette.
          </p>
        </Modal>
      )}
    </>
  );
}
