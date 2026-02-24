import { Link } from "react-router-dom";
import { ArrowRight, Shield, RefreshCw, Award, Glasses, Sun, Eye, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/products/ProductCard";
import { getFeaturedProducts } from "@/data/products";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    title: "Eyeglasses",
    description: "Prescription frames for every style",
    icon: Glasses,
    href: "/products?category=eyeglasses",
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=300&fit=crop",
  },
  {
    title: "Sunglasses",
    description: "UV protection meets fashion",
    icon: Sun,
    href: "/products?category=sunglasses",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
  },
  {
    title: "Contact Lenses",
    description: "Daily, monthly & specialty lenses",
    icon: Eye,
    href: "/products?category=contact-lenses",
    image: "https://images.unsplash.com/photo-1585314540237-13cb22881cb3?w=400&h=300&fit=crop",
  },
];

const features = [
  {
    title: "Blue Cut Lenses",
    description: "Protect your eyes from digital screens with our advanced blue light filtering technology.",
    icon: Shield,
  },
  {
    title: "UV Protection",
    description: "100% UV protection on all our sunglasses and lens coatings.",
    icon: Sun,
  },
  {
    title: "Lightweight Frames",
    description: "Premium materials engineered for all-day comfort without compromising style.",
    icon: RefreshCw,
  },
  {
    title: "Quality Certified",
    description: "Every pair meets international optical standards for clarity and durability.",
    icon: Award,
  },
];

function StaggeredGrid({ children, className }: { children: React.ReactNode[]; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  return (
    <div ref={ref} className={className}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.4, delay: i * 0.12, ease: "easeOut" }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const productsRef = useRef(null);
  const productsInView = useInView(productsRef, { once: false, margin: "-50px" });

  return (
    <Layout>
      <HeroCarousel />

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <ScrollAnimate>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Find the perfect eyewear for your lifestyle. From prescription glasses to
                designer sunglasses and comfortable contacts.
              </p>
            </div>
          </ScrollAnimate>

          <StaggeredGrid className="grid md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link key={category.title} to={category.href}>
                <Card className="group overflow-hidden h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <category.icon className="h-8 w-8 mb-2" />
                      <h3 className="text-xl font-bold">{category.title}</h3>
                      <p className="text-sm text-white/80">{category.description}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </StaggeredGrid>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ScrollAnimate>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Premium Lens Technology</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every pair of OptiVue glasses comes with advanced lens options to protect and
                enhance your vision.
              </p>
            </div>
          </ScrollAnimate>

          <StaggeredGrid className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center p-6 hover:shadow-md transition-shadow">
                <CardContent className="pt-4">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-light">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </StaggeredGrid>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <ScrollAnimate>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
                <p className="text-muted-foreground">Our most popular and newest arrivals</p>
              </div>
              <Button variant="outline" asChild className="hidden sm:flex">
                <Link to="/products">View All</Link>
              </Button>
            </div>
          </ScrollAnimate>

          <div
            ref={productsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredProducts.slice(0, 8).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={productsInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Button asChild>
              <Link to="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimate>
              <div>
                <h2 className="text-3xl font-bold mb-6">Why Choose OptiVue?</h2>
                <div className="space-y-4">
                  {[
                    "Premium quality lenses with advanced coatings",
                    "Wide selection of designer and affordable frames",
                    "Virtual try-on technology (coming soon)",
                    "Free shipping on orders over $99",
                    "1-year warranty on all frames",
                    "30-day hassle-free returns",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Button className="mt-8" asChild>
                  <Link to="/about">Learn More About Us</Link>
                </Button>
              </div>
            </ScrollAnimate>
            <ScrollAnimate delay={0.2}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&h=400&fit=crop"
                  alt="Quality eyewear"
                  className="rounded-2xl shadow-lg w-full"
                />
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <ScrollAnimate>
        <section className="py-16 gradient-teal text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to See the Difference?</h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust OptiVue for their eyewear needs.
              Shop now and experience premium quality at affordable prices.
            </p>
            <Button size="lg" variant="secondary" asChild className="gap-2">
              <Link to="/products">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </ScrollAnimate>
    </Layout>
  );
}
