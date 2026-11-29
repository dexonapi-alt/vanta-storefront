import campaign from "@/assets/campaign.asset.json";
import tee from "@/assets/tee.asset.json";
import hoodie from "@/assets/hoodie.asset.json";
import trouser from "@/assets/trouser.asset.json";
import detail from "@/assets/detail.asset.json";
import lifestyle from "@/assets/lifestyle.asset.json";
import flatlay from "@/assets/flatlay.asset.json";
export const images = {
  campaign: campaign.url,
  tee: tee.url,
  hoodie: hoodie.url,
  trouser: trouser.url,
  detail: detail.url,
  lifestyle: lifestyle.url,
  flatlay: flatlay.url,
};
export const categories = ["all", "tees", "hoodies", "outerwear", "bottoms"] as const;
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  colors: string[];
  sizes: string[];
  image: string;
  colorImages: Record<string, string>;
  badge: string;
  description: string;
  material: string;
};
const rows: [string, string, number, string[], string][] = [
  ["Essential Heavyweight Tee", "tees", 48, ["Chalk", "Black", "Stone"], "New"],
  ["Everyday Boxy Tee", "tees", 44, ["Charcoal", "Chalk"], "New"],
  ["Relaxed Cotton Tee", "tees", 42, ["Stone", "Chalk"], ""],
  ["Signature Pocket Tee", "tees", 52, ["Black", "Chalk"], "Best seller"],
  ["Long Sleeve Core Tee", "tees", 58, ["Chalk", "Charcoal"], ""],
  ["Core Pullover Hoodie", "hoodies", 98, ["Charcoal", "Black"], "Best seller"],
  ["Heavyweight Zip Hoodie", "hoodies", 118, ["Stone", "Charcoal"], "New"],
  ["Everyday Relaxed Hoodie", "hoodies", 92, ["Black", "Charcoal"], ""],
  ["Studio Loopback Hoodie", "hoodies", 108, ["Charcoal", "Stone"], ""],
  ["Studio Overshirt", "outerwear", 128, ["Charcoal", "Black"], "New"],
  ["Canvas Utility Jacket", "outerwear", 168, ["Stone", "Charcoal"], ""],
  ["Everyday Coach Jacket", "outerwear", 148, ["Black", "Charcoal"], ""],
  ["Everyday Relaxed Trouser", "bottoms", 88, ["Black", "Charcoal"], "New"],
  ["Utility Wide-Leg Pant", "bottoms", 108, ["Stone", "Black"], "Best seller"],
  ["Core Cotton Sweatpant", "bottoms", 82, ["Charcoal", "Black"], ""],
  ["Relaxed Everyday Short", "bottoms", 64, ["Black", "Stone"], ""],
];
const productColorImages: Record<string, Record<string, string>> = {
  "essential-heavyweight-tee": {
    Chalk: images.tee,
    Black: "/images/products/essential-heavyweight-tee-black.jpg",
    Stone: "/images/products/essential-heavyweight-tee-stone.jpg",
  },
  "everyday-boxy-tee": {
    Charcoal: "/images/products/everyday-boxy-tee.jpg",
    Chalk: "/images/products/everyday-boxy-tee-chalk.jpg",
  },
  "relaxed-cotton-tee": {
    Stone: "/images/products/relaxed-cotton-tee.jpg",
    Chalk: "/images/products/relaxed-cotton-tee-chalk.jpg",
  },
  "signature-pocket-tee": {
    Black: "/images/products/signature-pocket-tee.jpg",
    Chalk: "/images/products/signature-pocket-tee-chalk.jpg",
  },
  "long-sleeve-core-tee": {
    Chalk: "/images/products/long-sleeve-core-tee.jpg",
    Charcoal: "/images/products/long-sleeve-core-tee-charcoal.jpg",
  },
  "core-pullover-hoodie": {
    Charcoal: images.hoodie,
    Black: "/images/products/core-pullover-hoodie-black.jpg",
  },
  "heavyweight-zip-hoodie": {
    Stone: "/images/products/heavyweight-zip-hoodie.jpg",
    Charcoal: "/images/products/heavyweight-zip-hoodie-charcoal.jpg",
  },
  "everyday-relaxed-hoodie": {
    Black: "/images/products/everyday-relaxed-hoodie.jpg",
    Charcoal: "/images/products/everyday-relaxed-hoodie-charcoal.jpg",
  },
  "studio-loopback-hoodie": {
    Charcoal: "/images/products/studio-loopback-hoodie.jpg",
    Stone: "/images/products/studio-loopback-hoodie-stone.jpg",
  },
  "studio-overshirt": {
    Charcoal: "/images/products/studio-overshirt.jpg",
    Black: "/images/products/studio-overshirt-black.jpg",
  },
  "canvas-utility-jacket": {
    Stone: "/images/products/canvas-utility-jacket.jpg",
    Charcoal: "/images/products/canvas-utility-jacket-charcoal.jpg",
  },
  "everyday-coach-jacket": {
    Black: "/images/products/everyday-coach-jacket.jpg",
    Charcoal: "/images/products/everyday-coach-jacket-charcoal.jpg",
  },
  "everyday-relaxed-trouser": {
    Black: images.trouser,
    Charcoal: "/images/products/everyday-relaxed-trouser-charcoal.jpg",
  },
  "utility-wide-leg-pant": {
    Stone: "/images/products/utility-wide-leg-pant.jpg",
    Black: "/images/products/utility-wide-leg-pant-black.jpg",
  },
  "core-cotton-sweatpant": {
    Charcoal: "/images/products/core-cotton-sweatpant.jpg",
    Black: "/images/products/core-cotton-sweatpant-black.jpg",
  },
  "relaxed-everyday-short": {
    Black: "/images/products/relaxed-everyday-short.jpg",
    Stone: "/images/products/relaxed-everyday-short-stone.jpg",
  },
};
export function productImageForColor(product: Product, color?: string): string {
  if (color && product.colorImages[color]) {
    return product.colorImages[color];
  }
  return product.image;
}
export const products: Product[] = rows.map(([name, category, price, colors, badge]) => {
  const id = name.toLowerCase().replaceAll(" ", "-");
  const colorImages = productColorImages[id] ?? {};
  const defaultColor = colors[0] ?? "";
  return {
    id,
    name,
    category,
    price,
    colors,
    badge,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colorImages,
    image:
      colorImages[defaultColor] ??
      (category === "tees"
        ? images.tee
        : category === "hoodies"
          ? images.hoodie
          : category === "bottoms"
            ? images.trouser
            : images.flatlay),
    description: `An everyday staple, considered in every detail. The ${name.toLowerCase()} brings a relaxed silhouette, substantial hand feel, and effortless versatility to your daily rotation. Designed to wear well, season after season.`,
    material:
      category === "outerwear"
        ? "100% cotton canvas. Structured, durable, and garment washed."
        : "100% premium cotton. Substantial weight, soft hand feel, and pre-shrunk finish.",
  };
});
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
export type BagItem = { productId: string; color: string; size: string; quantity: number };
export const itemKey = (i: BagItem) => `${i.productId}/${i.color}/${i.size}`;
export function subtotal(items: BagItem[]) {
  return items.reduce(
    (sum, i) => sum + (products.find((p) => p.id === i.productId)?.price ?? 0) * i.quantity,
    0,
  );
}
export function filterProducts(
  category: string,
  search: string,
  size: string,
  color: string,
  max: number,
  sort: string,
) {
  const result = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()) &&
      (!size || p.sizes.includes(size)) &&
      (!color || p.colors.includes(color)) &&
      p.price <= max,
  );
  return result.sort((a, b) =>
    sort === "low"
      ? a.price - b.price
      : sort === "high"
        ? b.price - a.price
        : sort === "newest"
          ? Number(b.badge === "New") - Number(a.badge === "New")
          : 0,
  );
}
export function meta(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} — VANTA` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — VANTA` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}
