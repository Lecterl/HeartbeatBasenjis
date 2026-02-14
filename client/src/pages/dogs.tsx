import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Import images
import charlotte from "@assets/Charlotte_1771103549172.jpg";
import clementine from "@assets/Clementine_1771104270430.png";
import jupiter1 from "@assets/Jupiter_2_1771103549173.jpg";
import cute9 from "@assets/Cute_9_1771103549172.jpg";
import baby1 from "@assets/Baby_1_1771103549175.jpg";
import baby7 from "@assets/Baby_7_1771103549176.jpeg";

const dogs = [
  {
    name: "Charlotte",
    title: "Best of Opposite / Best Coat",
    image: charlotte,
    desc: "National Specialty Winner demonstrating exceptional type and movement.",
    tags: ["Champion", "Show Winner"],
    category: "Current"
  },
  {
    name: "Jupiter",
    title: "Best of Winners / Best of Breed",
    image: jupiter1,
    desc: "A stunning example of the breed standard with a wonderful temperament.",
    tags: ["Regional Winner", "Best of Breed"],
    category: "Current"
  },
  {
    name: "Clementine",
    title: "New Champion / Best of Winners",
    image: clementine,
    desc: "Beauty and brains combined, Clementine shines in and out of the ring.",
    tags: ["Champion", "Best of Winners"],
    category: "Current"
  },
  {
    name: "The Next Generation",
    title: "Future Stars",
    image: cute9,
    desc: "Our promising youngsters showing great potential.",
    tags: ["Puppies", "Hopefuls"],
    category: "Hopefuls"
  },
  {
    name: "Garden Explorer",
    title: "Puppy Life",
    image: baby1,
    desc: "Socialization and play are key to raising balanced Basenjis.",
    tags: ["Socialization", "Nature"],
    category: "Past/Retired"
  },
  {
    name: "Summer Fun",
    title: "Growing Up",
    image: baby7,
    desc: "Happy puppies enjoying the outdoors in a safe environment.",
    tags: ["Playtime", "Outdoors"],
    category: "Past/Retired"
  }
];

export default function DogsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero */}
      <section className="relative py-24 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge variant="outline" className="mb-4 px-4 py-1 border-primary/30 text-primary bg-background">Our Pack</Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-foreground">
            Meet the Heartbeat Family
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">
            From our current champions to our beloved retirees and promising hopefuls. 
            Each dog holds a special place in our hearts and history.
          </p>
        </div>
      </section>

      {/* Dog Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dogs.map((dog, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden border-none shadow-lg group hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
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
                  <CardContent className="p-6 bg-card relative flex-1 flex flex-col">
                    <div className="absolute -top-10 left-6 flex flex-wrap gap-2">
                      {dog.tags.map(tag => (
                        <Badge key={tag} className="bg-primary hover:bg-primary/90 text-white shadow-sm border-none">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="mt-2">
                      <h3 className="text-2xl font-serif font-bold mb-1">{dog.name}</h3>
                      <p className="text-primary font-medium text-sm uppercase tracking-wide mb-4">{dog.title}</p>
                      <p className="text-muted-foreground text-sm">{dog.category}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Interested in a Puppy?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Our breeding program is carefully planned. Contact us to learn about upcoming litters.
          </p>
          <Button asChild size="lg" variant="secondary" className="font-bold text-lg">
             <a href="/#contact">Get in Touch</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
