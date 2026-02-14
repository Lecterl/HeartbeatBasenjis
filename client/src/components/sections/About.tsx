import { motion } from "framer-motion";
import aboutImage from "@assets/Mo_2_1771103549173.jpg";
import { Badge } from "@/components/ui/badge";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative pl-8 pb-8"
          >
            <div className="absolute inset-0 bg-secondary/10 rounded-2xl transform translate-x-4 translate-y-4 -z-10" />
            <div className="absolute top-0 left-0 w-24 h-24 border-l-4 border-t-4 border-primary/30 rounded-tl-3xl -z-10" />
            
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src={aboutImage} 
                alt="Proud Basenji Handler" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-card p-6 rounded-xl shadow-xl max-w-xs hidden md:block z-20 border border-primary/10">
              <p className="font-serif text-xl italic text-primary mb-2">"A house is not a home without a Basenji."</p>
              <p className="text-sm text-muted-foreground font-bold">- Our Philosophy</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge variant="outline" className="mb-4 px-4 py-1 border-primary/30 text-primary">About Us</Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              More Than Just Breeders
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At Heartbeat Basenjis, we are dedicated preservationists of this ancient and unique breed. 
              Our journey began over a decade ago when we fell in love with the Basenji's intelligence, 
              independence, and cat-like cleanliness.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We breed for health, temperament, and conformation. Every puppy is raised in our home, 
              socialized from day one, and loved as our own until they find their forever families.
              We are proud members of the Basenji Club of America.
            </p>
            
            <div className="grid grid-cols-2 gap-8 border-t border-border pt-8">
              <div>
                <h3 className="text-3xl font-serif font-bold text-primary mb-1">10+</h3>
                <p className="font-medium text-foreground text-sm uppercase tracking-wider">Years Experience</p>
              </div>
              <div>
                <h3 className="text-3xl font-serif font-bold text-primary mb-1">50+</h3>
                <p className="font-medium text-foreground text-sm uppercase tracking-wider">Happy Families</p>
              </div>
              <div>
                <h3 className="text-3xl font-serif font-bold text-primary mb-1">100%</h3>
                <p className="font-medium text-foreground text-sm uppercase tracking-wider">Health Tested</p>
              </div>
              <div>
                <h3 className="text-3xl font-serif font-bold text-primary mb-1">AKC</h3>
                <p className="font-medium text-foreground text-sm uppercase tracking-wider">Registered</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
