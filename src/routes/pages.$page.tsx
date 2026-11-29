import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { servicePages, faqs } from "@/features/store/service";
import { images, meta } from "@/features/store/catalog";
export const Route = createFileRoute("/pages/$page")({
  loader: ({ params }) => {
    if (!servicePages[params.page] && !["contact", "faq"].includes(params.page)) throw notFound();
    return params.page;
  },
  head: ({ params }) =>
    meta(
      params.page === "contact"
        ? "Contact us"
        : params.page === "faq"
          ? "Frequently asked questions"
          : (servicePages[params.page]?.title ?? "Customer care"),
      params.page === "contact"
        ? "Get in touch with VANTA about orders, sizing, shipping, and returns."
        : params.page === "faq"
          ? "Answers to your questions about VANTA shipping, returns, sizing, payment, and garment care."
          : (servicePages[params.page]?.intro ?? "VANTA customer care."),
      params.page === "our-story" ? images.lifestyle : undefined,
    ),
  component: ServicePage,
});
function ServicePage() {
  const page = Route.useLoaderData();
  const [done, setDone] = useState(false);
  if (page === "contact")
    return (
      <div className="service-page">
        <p className="eyebrow">CUSTOMER CARE</p>
        <h1>Let’s talk.</h1>
        <p className="lead">A question about your everyday? We’re here for you.</p>
        {done ? (
          <div className="confirmation" role="status">
            <h2>Thank you for reaching out.</h2>
            <p>Your demo inquiry has been validated. It has not been sent to a support team.</p>
            <Button variant="outline" onClick={() => setDone(false)}>
              Write another message
            </Button>
          </div>
        ) : (
          <>
            <p className="fine-print">
              Demo contact form. No information is transmitted or stored.
            </p>
            <form
              className="service-form"
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
            >
              <label>
                Name
                <input name="name" required minLength={2} autoComplete="name" />
              </label>
              <label>
                Email
                <input name="email" required type="email" autoComplete="email" />
              </label>
              <label>
                Order number (optional)
                <input name="order" placeholder="e.g. VN-1001" />
              </label>
              <label>
                Inquiry category
                <select name="category" required>
                  <option value="">Select a category</option>
                  {["Order Status", "Shipping", "Returns", "Product Questions", "Other"].map(
                    (c) => (
                      <option key={c}>{c}</option>
                    ),
                  )}
                </select>
              </label>
              <label className="span-two">
                Message
                <textarea name="message" required minLength={10} placeholder="How can we help?" />
              </label>
              <Button type="submit">
                Send demo inquiry <ArrowRight />
              </Button>
            </form>
          </>
        )}
      </div>
    );
  if (page === "faq")
    return (
      <div className="service-page">
        <p className="eyebrow">A FEW THINGS WORTH KNOWING</p>
        <h1>
          Your questions,
          <br />
          answered.
        </h1>
        <p className="lead">Everything from finding your fit to caring for your favorites.</p>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    );
  const content = servicePages[page];
  if (!content) return null;
  return (
    <article className="service-page">
      <p className="eyebrow">VANTA / {page === "our-story" ? "OUR STORY" : "CUSTOMER CARE"}</p>
      <h1>{content.title}</h1>
      <p className="lead">{content.intro}</p>
      {page === "our-story" && (
        <img
          className="story-image"
          src={images.lifestyle}
          alt="VANTA’s everyday apparel worn in the city"
        />
      )}
      {content.sections.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p className="muted">{text}</p>
        </section>
      ))}
    </article>
  );
}
