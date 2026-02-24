import { Link } from "react-router-dom";
import {
  Award,
  Eye,
  Heart,
  Shield,
  Target,
  Users,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";

const values = [
  {
    icon: Eye,
    title: "Vision First",
    description:
      "Your eyesight is our priority. We combine premium optics with stylish designs to deliver eyewear that looks great and works perfectly.",
  },
  {
    icon: Shield,
    title: "Quality Assured",
    description:
      "Every pair of glasses undergoes rigorous quality testing. We use only premium materials and advanced lens technologies.",
  },
  {
    icon: Heart,
    title: "Customer Love",
    description:
      "We're committed to your satisfaction. From easy returns to responsive support, we're here to make your experience exceptional.",
  },
  {
    icon: Target,
    title: "Accessibility",
    description:
      "Premium eyewear shouldn't break the bank. We offer high-quality options at accessible prices for everyone.",
  },
];

const stats = [
  { value: "50,000+", label: "Happy Customers" },
  { value: "500+", label: "Frame Styles" },
  { value: "10+", label: "Years Experience" },
  { value: "4.9/5", label: "Customer Rating" },
];

const team = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief Optometrist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Michael Torres",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Emily Zhang",
    role: "Customer Experience Lead",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
  },
];

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-teal-light via-background to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Your Vision is Our <span className="text-gradient-teal">Mission</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              OptiVue was founded on a simple belief: everyone deserves access to
              high-quality eyewear that combines cutting-edge technology with
              timeless style—without the premium price tag.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">
                  {stat.value}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16" id="story">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2014, OptiVue started with a simple question: Why should
                  great eyewear cost so much? Our founders, a team of optometrists and
                  design enthusiasts, set out to revolutionize the eyewear industry.
                </p>
                <p>
                  By cutting out middlemen and working directly with premium
                  manufacturers, we've been able to offer designer-quality eyewear at
                  a fraction of traditional retail prices. But we never compromise on
                  what matters: precision optics, durable materials, and exceptional
                  customer service.
                </p>
                <p>
                  Today, OptiVue serves over 50,000 customers worldwide, with a
                  growing collection of over 500 frame styles. We're proud to be your
                  trusted partner in vision care.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&h=400&fit=crop"
                alt="OptiVue store"
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything we do is guided by our core values. They shape our products,
              our service, and our commitment to you.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="text-center h-full">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-full bg-teal-light flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&h=400&fit=crop"
                alt="Quality craftsmanship"
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
            <div className="order-1 lg:order-2">
              <Award className="h-12 w-12 text-primary mb-4" />
              <h2 className="text-3xl font-bold mb-6">Quality You Can Trust</h2>
              <div className="space-y-4">
                {[
                  "Premium materials sourced from leading manufacturers",
                  "Advanced lens coatings for clarity and protection",
                  "Rigorous quality testing on every frame",
                  "ISO certified manufacturing processes",
                  "1-year warranty on all products",
                  "Free adjustments and repairs",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Users className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Meet Our Experts</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our team of optical professionals and design experts work together to
              bring you the best eyewear experience.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <Card key={member.name} className="text-center overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="pt-4">
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 gradient-teal text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to See the Difference?</h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Experience the OptiVue difference for yourself. Browse our collection and
            find your perfect pair today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/products">Shop Now</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white text-white hover:bg-white/10"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
