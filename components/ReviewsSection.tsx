"use client";

import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useRef } from "react";
import Image from "next/image";

import { ScrollReveal } from "./ScrollReveal";

const reviews = [
  {
    name: "Mrs Wyre",
    detail: "Local Guide",
    quote:
      "This is the only place in New Zealand where you can be trained directly by Chinese national athletes, and where they even train athletes for the Chinese national team. The coaches are always smiling and focus on building a connection with the kids while maintaining discipline. ",
  },
  {
    name: "Wu Daisy",
    detail: "Local Guide",
    quote:
      "It's an amazing club for kids to learn Sanda! The coaches are very professional, passionate, and dedicated. A fantastic place for kids to learn, grow, and build confidence. Highly recommended! ❤️",
  },
  {
    name: "yujun linghu",
    detail: "Youth program parent",
    quote:
      "The classes are also varied, engaging and fun. Even though it’s a full hour of high-intensity training, my daughter stays focused and involved the whole time and absolutely loves it. Highly recommended!",
  },
  {
    name: "Lu",
    detail: "parent",
    quote:
      "My child been learning sanda here about a year. Heaps of improvement. Very professional and patient coaches. Great facility. Class is well organized. Child likes it very much. Very recommended.",
  },
  {
    name: "William W",
    detail: "parent",
    quote:
      "After a month of training, my child's physical coordination has improved significantly, and their self-confidence has increased. The coach is very dedicated and responsible! Highly recommended!",
  },
];

function ReviewStars({ className = "" }: { className?: string }) {
  return (
    <div
      aria-label="5 out of 5 stars"
      className={`flex items-center gap-1 text-secondary ${className}`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} aria-hidden="true" size={18} fill="currentColor" />
      ))}
    </div>
  );
}

function ReviewsSection() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollReviews = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;

    rail.scrollBy({
      left: direction * rail.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section id="reviews" className="bg-background-secondary py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12 flex flex-col gap-4 text-center">
            <h2
              className="tracking-wider"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              What Members Say
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-10 lg:grid-cols-[minmax(12rem,0.7fr)_minmax(0,2fr)] lg:items-center">
          <ScrollReveal>
            <div className="flex justify-center gap-2">
              <div className="flex-auto lg:flex-1 flex flex-col items-center text-center  lg:text-left">
                <div className="flex items-baseline gap-2">
                  <span className="display text-6xl">5.0</span>
                </div>
                <ReviewStars className="my-3" />
              </div>
              <div className="flex-1 flex flex-col items-center">
                <Image
                  src="/google-logo-official.svg"
                  alt="Google logo"
                  width={100}
                  height={40}
                />
                <p className="text-foreground/60 text-xs">average rating </p>
                <Image
                  src="/google-G-logo.svg"
                  alt="Google G-logo"
                  width={40}
                  height={40}
                  className="mt-4"
                />
              </div>
            </div>
          </ScrollReveal>

          <div className="min-w-0">
            <div className="mb-4 flex justify-end gap-2">
              <button
                type="button"
                aria-label="Previous reviews"
                onClick={() => scrollReviews(-1)}
                className="flex size-11 items-center justify-center border border-foreground/20 text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ArrowLeft aria-hidden="true" size={20} />
              </button>
              <button
                type="button"
                aria-label="Next reviews"
                onClick={() => scrollReviews(1)}
                className="flex size-11 items-center justify-center border border-foreground/20 text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ArrowRight aria-hidden="true" size={20} />
              </button>
            </div>

            <div
              ref={railRef}
              role="region"
              aria-label="Member reviews"
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:thin]"
            >
              {reviews.map((review) => (
                <article
                  key={review.name}
                  className="flex w-[min(82vw,22rem)] shrink-0 snap-start flex-col border-t-4 border-primary bg-background p-6 sm:p-7"
                >
                  <ReviewStars className="mb-5" />
                  <blockquote className="mb-8 flex-1 text-base leading-relaxed text-foreground/85">
                    &ldquo;
                    {review.quote}
                    &rdquo;
                  </blockquote>
                  <div className="flex items-end justify-between gap-4 border-t border-foreground/10 pt-4">
                    <div>
                      <p className="font-semibold">{review.name}</p>
                      <p className="mt-1 text-sm text-foreground/65">
                        {review.detail}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;
