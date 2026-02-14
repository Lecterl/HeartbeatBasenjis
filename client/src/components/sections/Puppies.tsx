import { motion } from "framer-motion";
import puppyImage from "@assets/Basket_2_1771103549171.jpg";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Puppies() {
  return (
    <section id="puppies" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Available Puppies
          </h2>
          <p className="text-muted-foreground text-lg">
            Our puppies are planned carefully to ensure the best health and temperament. 
            Join our waitlist for upcoming litters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Featured Litter Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full overflow-hidden border-none shadow-xl bg-card group">
              <div className="relative h-96 overflow-hidden">
                <img 
                  src={puppyImage} 
                  alt="Basenji Puppies" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-primary shadow-sm">
                  Expected Fall 2025
                </div>
              </div>
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-1">Upcoming Litter</h3>
                    <p className="text-muted-foreground">Ch. Luna x GrCh. Apollo</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">
                  We are expecting a litter of Red & Whites and Tri-Colors. 
                  Parents are fully health tested (Fanconi, PRA, Hips, Eyes).
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">AKC Registered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">Microchipped & Vaccinated</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">Health Guarantee</span>
                  </div>
                </div>
                <Button asChild className="w-full py-6 text-lg">
                  <a href="/questionnaire">Inquire About This Litter</a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="bg-primary/5 p-10 rounded-3xl border border-primary/10 h-full flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <h3 className="text-3xl font-serif font-bold mb-6 relative z-10">The Adoption Process</h3>
              <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-primary/20 pl-12 z-10">
                <div className="relative">
                  <div className="absolute -left-[3.25rem] bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">1</div>
                  <h4 className="font-bold text-lg mb-1">Application</h4>
                  <p className="text-muted-foreground text-sm">Fill out our detailed questionnaire so we can get to know you.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[3.25rem] bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">2</div>
                  <h4 className="font-bold text-lg mb-1">Phone Interview</h4>
                  <p className="text-muted-foreground text-sm">A friendly chat to discuss the breed's unique traits and your lifestyle.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[3.25rem] bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">3</div>
                  <h4 className="font-bold text-lg mb-1">Deposit & Waitlist</h4>
                  <p className="text-muted-foreground text-sm">Secure your spot for our upcoming litters.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[3.25rem] bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">4</div>
                  <h4 className="font-bold text-lg mb-1">Puppy Selection</h4>
                  <p className="text-muted-foreground text-sm">We match puppies to families based on temperament and lifestyle.</p>
                </div>
              </div>
              
              <Button asChild variant="link" className="mt-8 self-start p-0 text-primary font-bold text-lg group z-10">
                <a href="/questionnaire">Start Application <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" /></a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
