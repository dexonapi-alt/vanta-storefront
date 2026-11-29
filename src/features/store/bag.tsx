import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type BagItem, itemKey, products } from "./catalog";
type BagContextType = {
  items: BagItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (i: BagItem) => void;
  update: (key: string, q: number) => void;
};
const BagContext = createContext<BagContextType | null>(null);
export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem("vanta-bag") ?? "[]");
      if (Array.isArray(parsed))
        setItems(
          parsed.filter(
            (i): i is BagItem =>
              typeof i === "object" &&
              i !== null &&
              products.some(
                (p) =>
                  p.id === i.productId && p.colors.includes(i.color) && p.sizes.includes(i.size),
              ) &&
              Number.isInteger(i.quantity) &&
              i.quantity > 0,
          ),
        );
    } catch {
      /* Ignore corrupt saved bag. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("vanta-bag", JSON.stringify(items));
  }, [items, ready]);
  const add = (item: BagItem) => {
    setItems((prev) => {
      const found = prev.some((i) => itemKey(i) === itemKey(item));
      return found
        ? prev.map((i) =>
            itemKey(i) === itemKey(item) ? { ...i, quantity: i.quantity + item.quantity } : i,
          )
        : [...prev, item];
    });
    setOpen(true);
  };
  const update = (key: string, q: number) =>
    setItems((prev) =>
      q <= 0
        ? prev.filter((i) => itemKey(i) !== key)
        : prev.map((i) => (itemKey(i) === key ? { ...i, quantity: q } : i)),
    );
  return (
    <BagContext.Provider value={{ items, open, setOpen, add, update }}>
      {children}
    </BagContext.Provider>
  );
}
export function useBag() {
  const bag = useContext(BagContext);
  if (!bag) throw new Error("BagProvider required");
  return bag;
}
