import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";

const slides = [
  {
    title: "See the World in",
    highlight: "Perfect Clarity",
    description:
      "Discover premium eyewear that combines cutting-edge lens technology with timeless style. Your perfect pair awaits.",
    cta: { label: "Shop Now", href: "/products" },
    ctaSecondary: { label: "Find Your Style", href: "/face-shape-guide" },
    image:
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&h=600&fit=crop",
    imageAlt: "Premium Eyeglasses",
  },
  {
    title: "Summer Collection",
    highlight: "Sunglasses",
    description:
      "Shield your eyes in style with our curated range of UV-protected sunglasses. Bold frames, vibrant tints, unmatched comfort.",
    cta: { label: "Explore Sunglasses", href: "/products?category=sunglasses" },
    ctaSecondary: null,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=600&fit=crop",
    imageAlt: "Stylish Sunglasses",
  },
  {
    title: "Advanced",
    highlight: "Blue Cut Lenses",
    description:
      "Protect your eyes from harmful blue light with our advanced digital-screen-ready lenses. Work longer, see better.",
    cta: { label: "Shop Eyeglasses", href: "/products?category=eyeglasses" },
    ctaSecondary: null,
    image:
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&h=600&fit=crop",
    imageAlt: "Blue Cut Lenses",
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 150]);
  const textY = useTransform(scrollY, [0, 600], [0, 60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.3]);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 600);
    },
    [isTransitioning]
  );

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(
    () => goTo((current - 1 + slides.length) % slides.length),
    [current, goTo]
  );

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-light via-background to-background">
      {/* Parallax background image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <img
          src={slide.image}
          alt=""
          className="w-full h-[130%] object-cover opacity-10 scale-110"
        />
      </motion.div>

      <motion.div
        className="container mx-auto px-4 py-16 lg:py-24 relative z-10"
        style={{ opacity }}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[420px]">
          {/* Text with parallax */}
          <motion.div
            key={current}
            className="space-y-6 animate-fade-in"
            style={{ y: textY }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {slide.title}{" "}
              <span className="text-gradient-teal">{slide.highlight}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              {slide.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link to={slide.cta.href}>
                  {slide.cta.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              {slide.ctaSecondary && (
                <Button size="lg" variant="outline" asChild>
                  <Link to={slide.ctaSecondary.href}>
                    {slide.ctaSecondary.label}
                  </Link>
                </Button>
              )}
            </div>
          </motion.div>

          {/* Image with parallax */}
          <div className="relative hidden lg:block">
            <motion.div
              key={`img-${current}`}
              className="relative z-10 rounded-2xl overflow-hidden shadow-teal animate-fade-in"
              style={{ y: useTransform(scrollY, [0, 600], [0, -40]) }}
            >
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="w-full h-[420px] object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-8">
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === current
                    ? "w-8 bg-primary"
                    : "w-2 bg-primary/30 hover:bg-primary/50"
                )}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={prev}
              className="h-9 w-9 rounded-full"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={next}
              className="h-9 w-9 rounded-full"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
