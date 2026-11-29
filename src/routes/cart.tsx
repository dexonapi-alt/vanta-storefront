import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/features/store/catalog";
import { BagContents } from "@/features/store/ui";
export const Route = createFileRoute("/cart")({
  head: () =>
    meta(
      "Your shopping bag",
      "Review your VANTA essentials, selected colors and sizes, and continue to demo checkout.",
    ),
  component: Cart,
});
function Cart() {
  return (
    <div className="cart-page">
      <p className="eyebrow">YOUR EVERYDAY, IN THE MAKING</p>
      <h1>Your shopping bag.</h1>
      <BagContents />
    </div>
  );
}
