import { Link } from "react-router-dom";
import { Glasses, Circle, Square, Heart, Hexagon, RectangleHorizontal, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";

const faceShapes = [
  {
    name: "Oval",
    icon: Circle,
    description:
      "Oval faces are well-balanced with slightly wider cheekbones. The forehead and jaw are similar in width, with a gently rounded chin.",
    characteristics: [
      "Balanced proportions",
      "Slightly wider cheekbones",
      "Gentle chin curve",
      "Forehead slightly wider than jaw",
    ],
    recommendations: [
      "Most frame shapes work well",
      "Try bold geometric shapes",
      "Square or rectangular frames add angles",
      "Avoid oversized frames that overwhelm",
    ],
    bestFrames: ["Rectangle", "Square", "Aviator", "Wayfarer", "Cat-eye"],
    link: "/products?category=eyeglasses",
  },
  {
    name: "Round",
    icon: Circle,
    description:
      "Round faces have soft curves with similar width and length. Cheeks are full, and the chin is rounded with no sharp angles.",
    characteristics: [
      "Equal width and length",
      "Full cheeks",
      "Rounded chin",
      "Soft, curved features",
    ],
    recommendations: [
      "Angular frames add definition",
      "Rectangle and square shapes elongate",
      "Avoid round frames (too similar)",
      "Wider frames are flattering",
    ],
    bestFrames: ["Rectangle", "Square", "Geometric", "Browline", "Cat-eye"],
    link: "/products?category=eyeglasses&frameType=full-rim",
  },
  {
    name: "Square",
    icon: Square,
    description:
      "Square faces feature a strong, angular jawline with a broad forehead. The width and length are similar with defined angles.",
    characteristics: [
      "Strong angular jawline",
      "Broad forehead",
      "Similar width and length",
      "Defined angles",
    ],
    recommendations: [
      "Round or oval frames soften angles",
      "Curved shapes balance strong jaw",
      "Avoid sharp angular frames",
      "Slightly wider frames work well",
    ],
    bestFrames: ["Round", "Oval", "Aviator", "Rimless", "Curved rectangle"],
    link: "/products?category=eyeglasses&frameType=rimless",
  },
  {
    name: "Heart",
    icon: Heart,
    description:
      "Heart-shaped faces have a wider forehead that narrows to a pointed chin. Cheekbones are high and prominent.",
    characteristics: [
      "Wider forehead",
      "Pointed or narrow chin",
      "High cheekbones",
      "Tapers from top to bottom",
    ],
    recommendations: [
      "Bottom-heavy frames balance width",
      "Low-set temples draw eyes down",
      "Rimless or light frames reduce top-heaviness",
      "Avoid top-heavy or decorative frames",
    ],
    bestFrames: ["Oval", "Round", "Rimless", "Light-colored", "Cat-eye (subtle)"],
    link: "/products?category=eyeglasses&frameType=half-rim",
  },
  {
    name: "Oblong",
    icon: RectangleHorizontal,
    description:
      "Oblong faces are longer than they are wide, with a long straight cheek line. Forehead, cheekbones, and jaw are similar in width.",
    characteristics: [
      "Face longer than wide",
      "Straight cheek line",
      "Similar width throughout",
      "Long appearance",
    ],
    recommendations: [
      "Tall or oversized frames add width",
      "Decorative temples add breadth",
      "Deep frames shorten face length",
      "Avoid narrow or small frames",
    ],
    bestFrames: ["Oversized", "Square", "Round", "Decorative", "Aviator"],
    link: "/products?category=eyeglasses",
  },
  {
    name: "Diamond",
    icon: Hexagon,
    description:
      "Diamond faces feature narrow foreheads and jawlines with wide, high cheekbones. This is a rare and distinctive face shape.",
    characteristics: [
      "Narrow forehead and jaw",
      "Wide, high cheekbones",
      "Pointed chin",
      "Dramatic angles",
    ],
    recommendations: [
      "Oval or cat-eye frames highlight cheekbones",
      "Rimless frames soften angles",
      "Frames with detailing on top add width",
      "Avoid narrow frames",
    ],
    bestFrames: ["Oval", "Cat-eye", "Rimless", "Browline", "Semi-rimless"],
    link: "/products?category=eyeglasses&frameType=half-rim",
  },
];

export default function FaceShapeGuidePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-light via-background to-background py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Perfect <span className="text-gradient-teal">Frame</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Not sure which frames suit you best? Our face shape guide helps you discover
            the most flattering eyewear for your unique features.
          </p>
        </div>
      </section>

      {/* How to Determine Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">
            How to Determine Your Face Shape
          </h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-bold text-primary">1</span>
                </div>
                <h3 className="font-semibold mb-2">Measure</h3>
                <p className="text-sm text-muted-foreground">
                  Look in a mirror and trace your face outline
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-bold text-primary">2</span>
                </div>
                <h3 className="font-semibold mb-2">Compare</h3>
                <p className="text-sm text-muted-foreground">
                  Note your forehead, cheekbone, and jawline widths
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-bold text-primary">3</span>
                </div>
                <h3 className="font-semibold mb-2">Observe</h3>
                <p className="text-sm text-muted-foreground">
                  Check your face length vs width ratio
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-bold text-primary">4</span>
                </div>
                <h3 className="font-semibold mb-2">Match</h3>
                <p className="text-sm text-muted-foreground">
                  Find the shape below that matches yours
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Face Shapes Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">Face Shape Guide</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faceShapes.map((shape) => (
              <Card key={shape.name} className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-teal-light flex items-center justify-center">
                      <shape.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{shape.name} Face</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground">{shape.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2 text-sm">Characteristics:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {shape.characteristics.map((char) => (
                        <li key={char} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {char}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2 text-sm">Frame Recommendations:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {shape.recommendations.map((rec) => (
                        <li key={rec} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-success" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2 text-sm">Best Frame Styles:</h4>
                    <div className="flex flex-wrap gap-2">
                      {shape.bestFrames.map((frame) => (
                        <span
                          key={frame}
                          className="text-xs px-2 py-1 bg-muted rounded-full"
                        >
                          {frame}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button asChild className="w-full mt-4 gap-2">
                    <Link to={shape.link}>
                      Shop {shape.name} Face Frames
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <Glasses className="h-12 w-12 mx-auto text-primary mb-4" />
          <h2 className="text-2xl font-bold mb-4">Still Not Sure?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Our team of optical experts is here to help. Contact us for personalized
            recommendations based on your face shape and style preferences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/products">Browse All Frames</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
