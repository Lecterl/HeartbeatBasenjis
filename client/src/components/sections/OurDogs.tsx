import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

// Import images
import charlotte from "@assets/Charlotte_1771103549172.jpg";
import clementine from "@assets/Clementine_1771103549172.jpg";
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
  },
  {
    name: "The Next Generation",
    title: "Future Stars",
    image: cute9,
    desc: "Our promising youngsters showing great potential.",
    tags: ["Puppies", "Hopefuls"]
  },
  {
    name: "Garden Explorer",
    title: "Puppy Life",
    image: baby1,
    desc: "Socialization and play are key to raising balanced Basenjis.",
    tags: ["Socialization", "Nature"]
  },
  {
    name: "Summer Fun",
    title: "Growing Up",
    image: baby7,
    desc: "Happy puppies enjoying the outdoors in a safe environment.",
    tags: ["Playtime", "Outdoors"]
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
          <p className="text-muted-foreground text-lg">
            Our dogs are champions in the ring and beloved family members at home.
            Each one represents our commitment to the breed standard.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {dogs.map((dog, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden border-none shadow-lg group hover:shadow-2xl transition-all duration-300">
                      <div className="aspect-[3/4] overflow-hidden relative">
                        <img
                          src={dog.image}
                          alt={dog.name}
                          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${dog.name === "Clementine" ? "brightness-110 contrast-105 saturate-105" : ""}`}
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
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="-left-12 border-primary/20 hover:bg-primary hover:text-white" />
              <CarouselNext className="-right-12 border-primary/20 hover:bg-primary hover:text-white" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
