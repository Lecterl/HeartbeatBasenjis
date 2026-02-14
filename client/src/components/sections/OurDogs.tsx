import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Import images
import charlotte from "@assets/Charlotte_1771103549172.jpg";
import clementine from "@assets/Clementine_1771104270430.png";
import jupiter1 from "@assets/Jupiter_2_1771103549173.jpg";

const featuredDogs = [
  {
    name: "Charlotte",
    title: "Best of Opposite / Best Coat",
    image: charlotte,
    desc: "National Specialty Winner demonstrating exceptional type and movement.",
    tags: ["Champion", "Show Winner"]
  },
  {
    name: "Jupiter",
    title: "Best of Winners / Best of Breed",
    image: jupiter1,
    desc: "A stunning example of the breed standard with a wonderful temperament.",
    tags: ["Regional Winner", "Best of Breed"]
  },
  {
    name: "Clementine",
    title: "New Champion / Best of Winners",
    image: clementine,
    desc: "Beauty and brains combined, Clementine shines in and out of the ring.",
    tags: ["Champion", "Best of Winners"]
  }
];

export default function OurDogs() {
  return (
    <section id="dogs" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1 border-primary/30 text-primary">Our Pride</Badge>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Meet the Heartbeat Family
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Our dogs are champions in the ring and beloved family members at home.
            Each one represents our commitment to the breed standard.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {featuredDogs.map((dog, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-lg group hover:shadow-2xl transition-all duration-300">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={dog.image}
                  alt={dog.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <p className="text-white text-sm font-medium">{dog.desc}</p>
                </div>
              </div>
              <CardContent className="p-6 bg-card relative">
                <div className="absolute -top-10 left-6 flex flex-wrap gap-2">
                  {dog.tags.map(tag => (
                    <Badge key={tag} className="bg-primary hover:bg-primary/90 text-white shadow-sm border-none">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h3 className="text-2xl font-serif font-bold mt-2 mb-1">{dog.name}</h3>
                <p className="text-primary font-medium text-sm uppercase tracking-wide">{dog.title}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <div className="text-center">
          <Button asChild size="lg" className="px-8 py-6 text-lg font-bold">
            <Link href="/dogs">View All Our Dogs</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
