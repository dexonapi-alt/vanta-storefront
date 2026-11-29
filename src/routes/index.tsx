import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images, products, meta } from "@/features/store/catalog";
import { ProductCard, Newsletter } from "@/features/store/ui";
export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Made for the everyday.",
      "Discover considered everyday essentials. Premium cotton tees, heavyweight hoodies, and relaxed silhouettes.",
      images.campaign,
    ),
  component: Home,
});
function Home() {
  return (
    <>
      <section className="hero fade-in">
        <img
          src={images.campaign}
          alt="VANTA campaign: charcoal cotton essentials in a sunlit architectural courtyard"
          fetchPriority="high"
        />
        <div className="hero-content">
          <p className="eyebrow">THE EVERYDAY COLLECTION — 01</p>
          <h1>
            Made for
            <br />
            the everyday.
          </h1>
          <p>
            Considered essentials. Effortless silhouettes.
            <br />
            Good clothes, for whatever the day brings.
          </p>
          <Button asChild className="hero-button">
            <Link to="/collections/$category" params={{ category: "all" }}>
              Shop the collection <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="hero-bottom">
          <span>LESS, BUT BETTER.</span>
          <span>DESIGNED WITH INTENTION. WORN ON REPEAT.</span>
          <span>01 / EVERYDAY</span>
        </div>
      </section>
      <div className="intro-line">
        <span>Premium materials</span>
        <span>Considered design</span>
        <span>Everyday, by intention</span>
      </div>
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FRESH IN THE ROTATION</p>
            <h2>New arrivals</h2>
          </div>
          <Link
            className="text-link"
            to="/collections/$category"
            params={{ category: "all" }}
            search={{ sort: "newest" }}
          >
            View all arrivals <ArrowRight />
          </Link>
        </div>
        <div className="product-grid">
          {[products[0], products[5], products[12], products[1]].map(
            (p) => p && <ProductCard key={p.id} product={p} />,
          )}
        </div>
      </section>
      <section className="feature-editorial">
        <img
          loading="lazy"
          src={images.flatlay}
          alt="Considered cotton essentials arranged in the studio"
        />
        <div>
          <p className="eyebrow">THE CORE COLLECTION</p>
          <h2>
            Good pieces.
            <br />
            Great on repeat.
          </h2>
          <p>
            The foundation of a well-considered wardrobe. Honest materials, relaxed proportions, and
            nothing that doesn’t need to be there.
          </p>
          <Link className="text-link" to="/collections/$category" params={{ category: "all" }}>
            Discover the essentials <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="lifestyle">
        <img
          loading="lazy"
          src={images.lifestyle}
          alt="Two models wearing the VANTA everyday collection"
        />
        <div className="lifestyle-copy">
          <p className="eyebrow">NO OCCASION NECESSARY.</p>
          <h2>Life happens in the everyday.</h2>
          <Link className="text-link" to="/pages/$page" params={{ page: "our-story" }}>
            This is VANTA <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE ONES YOU COME BACK TO</p>
            <h2>Worn on repeat</h2>
          </div>
          <Link className="text-link" to="/collections/$category" params={{ category: "all" }}>
            Shop all essentials <ArrowRight />
          </Link>
        </div>
        <div className="product-grid">
          {[products[3], products[13], products[6], products[2]].map(
            (p) => p && <ProductCard key={p.id} product={p} />,
          )}
        </div>
      </section>
      <section className="feature-editorial">
        <img
          loading="lazy"
          src={images.detail}
          alt="Precise cotton stitching and heavyweight fabric texture"
        />
        <div>
          <p className="eyebrow">IT’S ALL IN THE DETAILS</p>
          <h2>
            Nothing extra.
            <br />
            Everything considered.
          </h2>
          <p>
            Weight you can feel. Construction you can trust. We believe the best clothes speak
            quietly — and stay with you for a long time.
          </p>
          <Link className="text-link" to="/pages/$page" params={{ page: "our-story" }}>
            Our approach <ArrowRight />
          </Link>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
