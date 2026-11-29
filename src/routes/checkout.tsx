import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useBag } from "@/features/store/bag";
import { money, subtotal, meta, products } from "@/features/store/catalog";
export const Route = createFileRoute("/checkout")({
  head: () =>
    meta(
      "Demo checkout",
      "Preview the VANTA checkout experience. No payment will be taken and no real order will be placed.",
    ),
  component: Checkout,
});
function Checkout() {
  const { items } = useBag();
  const [done, setDone] = useState(false);
  const total = subtotal(items);
  const shipping = total >= 150 ? 0 : 8;
  return (
    <div className="service-page">
      <p className="eyebrow">VANTA / DEMO CHECKOUT</p>
      <h1>{done ? "Thank you." : "One step closer."}</h1>
      <div className="demo-note">
        <strong>Demo checkout — no payment is taken.</strong>
        <br />
        No real order is placed, no card details are collected, and no confirmation email is sent.
      </div>
      {done ? (
        <div className="confirmation" role="status">
          <h2>Your demo order is complete.</h2>
          <p>
            You’ve previewed the VANTA shopping experience. Your bag is preserved so you can keep
            exploring.
          </p>
          <Button asChild>
            <Link to="/collections/$category" params={{ category: "all" }}>
              Back to the collection
            </Link>
          </Button>
        </div>
      ) : items.length === 0 ? (
        <>
          <p>Your bag is empty.</p>
          <Button asChild>
            <Link to="/collections/$category" params={{ category: "all" }}>
              Shop the collection
            </Link>
          </Button>
        </>
      ) : (
        <>
          <div className="checkout-summary">
            {items.map((i, index) => (
              <p key={index}>
                {products.find((p) => p.id === i.productId)?.name} · {i.color} / {i.size} ×{" "}
                {i.quantity}
              </p>
            ))}
            <p>Subtotal: {money(total)}</p>
            <p>Standard US shipping: {shipping === 0 ? "Complimentary" : money(shipping)}</p>
            <strong>Total: {money(total + shipping)}</strong>
          </div>
          <form
            className="service-form"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <label>
              Name
              <input required minLength={2} autoComplete="name" />
            </label>
            <label>
              Email
              <input required type="email" autoComplete="email" />
            </label>
            <label className="span-two">
              Address
              <input required minLength={5} autoComplete="street-address" />
            </label>
            <label>
              City
              <input required autoComplete="address-level2" />
            </label>
            <label>
              State
              <input required minLength={2} autoComplete="address-level1" />
            </label>
            <label>
              ZIP code
              <input
                required
                pattern="[0-9]{5}(-[0-9]{4})?"
                autoComplete="postal-code"
                title="Enter a five-digit US ZIP code"
              />
            </label>
            <label>
              Country
              <input value="United States" readOnly />
            </label>
            <Button className="span-two" type="submit">
              Complete demo order
            </Button>
          </form>
        </>
      )}
    </div>
  );
}
