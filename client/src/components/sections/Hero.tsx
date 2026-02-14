import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/Racing_2_1771103549174.jpg";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Basenjis running in meadow"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/20" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 md:px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/90 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-sm shadow-lg">
            Est. 2015
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold mb-6 leading-tight drop-shadow-2xl">
            Heartbeat <br/> Basenjis
          </h1>
          <p className="text-lg md:text-2xl max-w-2xl mx-auto mb-10 text-white/95 font-medium drop-shadow-lg leading-relaxed">
            Preserving the Barkless Dog of Africa. <br/>
            Raised with love, bred for health, and destined for your heart.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="text-lg px-10 py-7 rounded-full bg-primary hover:bg-primary/90 text-white border-none shadow-xl transition-transform hover:scale-105">
              Meet Our Dogs
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-10 py-7 rounded-full bg-white/10 backdrop-blur-md border-white/50 text-white hover:bg-white/20 shadow-xl transition-transform hover:scale-105">
              Available Puppies
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-10 h-10 opacity-80 drop-shadow-lg" />
      </motion.div>
    </section>
  );
}
