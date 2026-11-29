import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Search, ShoppingBag, Menu, X, Plus, Minus, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBag } from "./bag";
import { products, money, itemKey, subtotal, productImageForColor, type Product } from "./catalog";
export function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", key);
    };
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-heading">
          <h2>{title}</h2>
          <Button variant="ghost" size="icon" aria-label="Close" onClick={onClose}>
            <X />
          </Button>
        </div>
        {children}
      </section>
    </div>
  );
}
export function Header() {
  const bag = useBag();
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  return (
    <>
      <div className="announcement">
        Thoughtfully made. Worn every day. <span>Complimentary US shipping on orders $150+</span>
      </div>
      <header className="site-header">
        <Button
          className="mobile-menu"
          variant="ghost"
          size="icon"
          aria-label="Open navigation"
          onClick={() => setMenu(true)}
        >
          <Menu />
        </Button>
        <Link className="wordmark" to="/">
          VANTA<span>®</span>
        </Link>
        <nav className="desktop-nav">
          <Link to="/collections/$category" params={{ category: "all" }}>
            Shop
          </Link>
          <Link
            to="/collections/$category"
            params={{ category: "all" }}
            search={{ sort: "newest" }}
          >
            New Arrivals
          </Link>
          <Link to="/collections/$category" params={{ category: "tees" }}>
            Clothing
          </Link>
          <Link to="/pages/$page" params={{ page: "our-story" }}>
            Our Story
          </Link>
        </nav>
        <div className="header-tools">
          <span className="currency">US / USD</span>
          <Button variant="ghost" size="icon" aria-label="Search" onClick={() => setSearch(true)}>
            <Search />
          </Button>
          <Button
            variant="ghost"
            className="bag-button"
            aria-label={`Shopping bag (${bag.items.reduce((s, i) => s + i.quantity, 0)})`}
            onClick={() => bag.setOpen(true)}
          >
            <ShoppingBag />
            <span>{bag.items.reduce((s, i) => s + i.quantity, 0)}</span>
          </Button>
        </div>
      </header>
      {menu && (
        <Modal title="VANTA" onClose={() => setMenu(false)}>
          <nav className="mobile-links">
            {["all", "tees", "hoodies", "outerwear", "bottoms"].map((c) => (
              <Link
                key={c}
                to="/collections/$category"
                params={{ category: c }}
                onClick={() => setMenu(false)}
              >
                {c === "all" ? "Shop all" : c}
              </Link>
            ))}
            <Link to="/pages/$page" params={{ page: "our-story" }} onClick={() => setMenu(false)}>
              Our Story
            </Link>
          </nav>
        </Modal>
      )}
      {search && (
        <Modal title="Find your everyday." onClose={() => setSearch(false)}>
          <input
            className="search-input"
            autoFocus
            placeholder="Search tees, hoodies, trousers…"
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="search-results">
            {products
              .filter(
                (p) =>
                  query && `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
              )
              .map((p) => (
                <Link
                  key={p.id}
                  to="/products/$slug"
                  params={{ slug: p.id }}
                  onClick={() => setSearch(false)}
                >
                  <img src={p.image} alt={p.name} />
                  <span>
                    {p.name}
                    <small>{money(p.price)}</small>
                  </span>
                  <ArrowUpRight />
                </Link>
              ))}
            {query &&
              !products.some((p) =>
                `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
              ) && <p>No matches for “{query}”. Try tees, hoodies, or bottoms.</p>}
            {!query && <p className="muted">The pieces you’ll keep reaching for.</p>}
          </div>
        </Modal>
      )}
    </>
  );
}
export function ProductCard({
  product: p,
  activeColor,
}: {
  product: Product;
  activeColor?: string;
}) {
  const [quick, setQuick] = useState(false);
  const [selectedColor, setSelectedColor] = useState(() =>
    activeColor && p.colors.includes(activeColor) ? activeColor : (p.colors[0] ?? ""),
  );
  const bag = useBag();
  useEffect(() => {
    if (activeColor && p.colors.includes(activeColor)) {
      setSelectedColor(activeColor);
    } else if (!activeColor) {
      setSelectedColor(p.colors[0] ?? "");
    }
  }, [activeColor, p.colors]);
  const currentImage = productImageForColor(p, selectedColor);
  return (
    <article className="product-card">
      <div className="product-photo">
        <Link
          to="/products/$slug"
          params={{ slug: p.id }}
          search={selectedColor ? { color: selectedColor } : {}}
        >
          <img loading="lazy" src={currentImage} alt={`${p.name} — ${selectedColor}`} />
        </Link>
        {p.badge && <span className="product-badge">{p.badge}</span>}
        <Button
          className="quick-add"
          variant="secondary"
          size="icon"
          aria-label={`Quick add ${p.name}`}
          onClick={() => setQuick(true)}
        >
          <Plus />
        </Button>
      </div>
      <div className="product-caption">
        <Link
          to="/products/$slug"
          params={{ slug: p.id }}
          search={selectedColor ? { color: selectedColor } : {}}
        >
          {p.name}
        </Link>
        <span>{money(p.price)}</span>
      </div>
      <div className="product-colors">
        {p.colors.map((c) => (
          <button
            key={c}
            type="button"
            title={c}
            aria-label={`Preview ${p.name} in ${c}`}
            aria-pressed={selectedColor === c}
            className={`swatch swatch-${c.toLowerCase()}${selectedColor === c ? " swatch-active" : ""}`}
            onClick={() => setSelectedColor(c)}
          />
        ))}
        <small>{selectedColor || `${p.colors.length} colors`}</small>
      </div>
      {quick && (
        <Modal title={p.name} onClose={() => setQuick(false)}>
          <p>
            {money(p.price)} · {selectedColor}
          </p>
          <p className="muted">Select your size</p>
          <div className="size-options">
            {p.sizes.map((s) => (
              <Button
                key={s}
                variant="outline"
                onClick={() => {
                  if (selectedColor) {
                    bag.add({ productId: p.id, size: s, color: selectedColor, quantity: 1 });
                    setQuick(false);
                  }
                }}
              >
                {s}
              </Button>
            ))}
          </div>
          <Link
            className="text-link"
            to="/products/$slug"
            params={{ slug: p.id }}
            search={selectedColor ? { color: selectedColor } : {}}
            onClick={() => setQuick(false)}
          >
            View all colors and details <ArrowRight />
          </Link>
        </Modal>
      )}
    </article>
  );
}
export function BagContents() {
  const bag = useBag();
  const total = subtotal(bag.items);
  return (
    <>
      <p className="shipping-note">
        {total >= 150
          ? "Your order qualifies for complimentary US shipping."
          : `${money(150 - total)} away from complimentary US shipping.`}
      </p>
      <progress className="shipping-progress" max={150} value={Math.min(total, 150)} />
      {bag.items.length === 0 ? (
        <div className="empty-bag">
          <ShoppingBag />
          <h3>A little room for the everyday.</h3>
          <p>Your bag is currently empty.</p>
          <Button asChild onClick={() => bag.setOpen(false)}>
            <Link to="/collections/$category" params={{ category: "all" }}>
              Explore the collection
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="bag-items">
            {bag.items.map((i) => {
              const p = products.find((p) => p.id === i.productId);
              if (!p) return null;
              return (
                <article className="bag-item" key={itemKey(i)}>
                  <img src={productImageForColor(p, i.color)} alt={`${p.name} — ${i.color}`} />
                  <div>
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.id }}
                      onClick={() => bag.setOpen(false)}
                    >
                      {p.name}
                    </Link>
                    <p className="muted">
                      {i.color} / {i.size}
                    </p>
                    <div className="quantity">
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Decrease ${p.name}`}
                        onClick={() => bag.update(itemKey(i), i.quantity - 1)}
                      >
                        <Minus />
                      </Button>
                      <span>{i.quantity}</span>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Increase ${p.name}`}
                        onClick={() => bag.update(itemKey(i), i.quantity + 1)}
                      >
                        <Plus />
                      </Button>
                    </div>
                    <Button
                      variant="link"
                      className="remove"
                      onClick={() => bag.update(itemKey(i), 0)}
                    >
                      Remove
                    </Button>
                  </div>
                  <span>{money(p.price * i.quantity)}</span>
                </article>
              );
            })}
          </div>
          <div className="bag-summary">
            <div>
              <span>Subtotal</span>
              <span>{money(total)}</span>
            </div>
            <p className="muted">Shipping calculated at checkout.</p>
            <Button asChild className="full-button" onClick={() => bag.setOpen(false)}>
              <Link to="/checkout">
                Continue to demo checkout <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="link"
              className="full-button"
              onClick={() => bag.setOpen(false)}
            >
              <Link to="/collections/$category" params={{ category: "all" }}>
                Continue shopping
              </Link>
            </Button>
          </div>
        </>
      )}
    </>
  );
}
export function BagDrawer() {
  const bag = useBag();
  return bag.open ? (
    <div className="overlay drawer-overlay" onClick={() => bag.setOpen(false)}>
      <aside
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your shopping bag"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-heading">
          <h2>Your bag ({bag.items.reduce((s, i) => s + i.quantity, 0)})</h2>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close bag"
            onClick={() => bag.setOpen(false)}
          >
            <X />
          </Button>
        </div>
        <BagContents />
        <Link className="text-link" to="/cart" onClick={() => bag.setOpen(false)}>
          View shopping bag <ArrowRight />
        </Link>
      </aside>
    </div>
  ) : null;
}
export function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="newsletter">
      <div>
        <p className="eyebrow">THE VANTA LETTER</p>
        <h2>
          A little less noise.
          <br />A little more intention.
        </h2>
        <p className="muted">
          New collections, considered stories, and a few things worth sharing.
        </p>
      </div>
      {done ? (
        <p role="status">
          You’re on the list. Welcome to VANTA.
          <br />
          <small>Demo subscription — no email has been sent.</small>
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <div className="newsletter-input">
            <input id="newsletter-email" type="email" required placeholder="Your email address" />
            <Button type="submit" variant="ghost" size="icon" aria-label="Subscribe">
              <ArrowRight />
            </Button>
          </div>
          <p className="fine-print">
            By subscribing, you agree to our{" "}
            <Link to="/pages/$page" params={{ page: "privacy-policy" }}>
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      )}
    </section>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div>
          <Link className="wordmark footer-brand" to="/">
            VANTA<span>®</span>
          </Link>
          <p className="muted">
            Made for the everyday.
            <br />
            Considered essentials. Lasting character.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          {["all", "tees", "hoodies", "outerwear", "bottoms"].map((c) => (
            <Link key={c} to="/collections/$category" params={{ category: c }}>
              {c === "all" ? "Shop all" : c}
            </Link>
          ))}
        </div>
        <div>
          <h3>Customer care</h3>
          {[
            ["contact", "Contact us"],
            ["faq", "FAQs"],
            ["shipping-policy", "Shipping"],
            ["returns-policy", "Returns & exchanges"],
          ].map(
            ([page, label]) =>
              page && (
                <Link key={page} to="/pages/$page" params={{ page }}>
                  {label}
                </Link>
              ),
          )}
          <Link to="/cart">Shopping bag</Link>
        </div>
        <div>
          <h3>VANTA</h3>
          <Link to="/pages/$page" params={{ page: "our-story" }}>
            Our story
          </Link>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight />
          </a>
          <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
            Pinterest <ArrowUpRight />
          </a>
          <span className="muted">United States · USD</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VANTA. All rights reserved.</span>
        <div>
          <Link to="/pages/$page" params={{ page: "privacy-policy" }}>
            Privacy policy
          </Link>
          <Link to="/pages/$page" params={{ page: "terms" }}>
            Terms of service
          </Link>
          <span>Demo storefront</span>
        </div>
      </div>
    </footer>
  );
}
