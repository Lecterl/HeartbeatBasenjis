import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Trophy, Timer, Flag, Waves, Search, Rat } from "lucide-react";

import agilityImg from "@/assets/images/agility.jpg";
import scentImg from "@/assets/images/scent-work.jpg";
import barnImg from "@/assets/images/barn-hunt.jpg";
import waterImg from "@/assets/images/dock-diving.jpg";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Sports() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden flex items-center justify-center bg-secondary/90 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={agilityImg}
            alt="Dog Agility"
            className="w-full h-full object-cover opacity-30 grayscale mix-blend-multiply"
          />
        </div>
        <div className="container relative z-10 px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-primary text-white border-none text-md px-4 py-1">Versatile & Active</Badge>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
              Canine Sports
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">
              Beyond the racetrack, Basenjis are intelligent athletes capable of excelling in a variety of performance events.
              Discover new ways to bond with your dog.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="agility" className="w-full">
            <div className="flex justify-center mb-12 overflow-x-auto pb-4 md:pb-0">
              <TabsList className="grid w-full max-w-4xl grid-cols-2 md:grid-cols-4 h-auto p-1 bg-muted/50 rounded-xl md:rounded-full gap-2">
                <TabsTrigger value="agility" className="rounded-lg md:rounded-full py-3 text-sm md:text-base font-serif data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
                  Agility
                </TabsTrigger>
                <TabsTrigger value="scent" className="rounded-lg md:rounded-full py-3 text-sm md:text-base font-serif data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
                  Scent Trials
                </TabsTrigger>
                <TabsTrigger value="barn" className="rounded-lg md:rounded-full py-3 text-sm md:text-base font-serif data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
                  Barn Hunt / RATS
                </TabsTrigger>
                <TabsTrigger value="water" className="rounded-lg md:rounded-full py-3 text-sm md:text-base font-serif data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
                  Watersports
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Agility Content */}
            <TabsContent value="agility" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Speed & Precision</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Agility is a fast-paced sport where a handler directs a dog through an obstacle course in a race for both time and accuracy. 
                    Dogs run off-leash with no food or toys as incentives, and the handler can touch neither dog nor obstacles.
                  </p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start gap-3">
                      <Flag className="w-6 h-6 text-primary shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold">The Course</h4>
                        <p className="text-sm text-muted-foreground">Includes jumps, tunnels, weave poles, and contact obstacles like the A-frame.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Trophy className="w-6 h-6 text-primary shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold">Teamwork</h4>
                        <p className="text-sm text-muted-foreground">Builds an incredible bond and communication between you and your Basenji.</p>
                      </div>
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-4">
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      <a href="http://www.ckcagilityteam.ca/about.html" target="_blank" rel="noopener noreferrer">CKC Agility Team</a>
                    </Button>
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      <a href="https://www.ckc.ca/en/Events/Overview-of-Events/Agility" target="_blank" rel="noopener noreferrer">CKC Agility Overview</a>
                    </Button>
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl overflow-hidden shadow-xl aspect-video"
                >
                  <img src={agilityImg} alt="Dog Agility Course" className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </TabsContent>

            {/* Scent Trials Content */}
            <TabsContent value="scent" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                 <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-xl aspect-video"
                >
                  <img src={scentImg} alt="Scent Detection" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="order-1 lg:order-2"
                >
                  <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">The Power of the Nose</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Scent detection is a sport that mimics the task of working detection dogs. 
                    It is a positive, challenging activity that allows dogs to use their strongest natural sense in a way that is fun and engaging.
                  </p>
                  
                  <div className="bg-muted/30 p-6 rounded-xl border border-border mb-6">
                    <h4 className="font-bold flex items-center gap-2 mb-2">
                      <Search className="w-5 h-5 text-primary" />
                      How it works
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Dogs are trained to locate specific target odors (like wintergreen, pine, or anise) in various environments such as containers, interiors, exteriors, and vehicles.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      <a href="https://www.ckc.ca/en/Events/Overview-of-Events/Scent-Detection" target="_blank" rel="noopener noreferrer">CKC Scent Detection</a>
                    </Button>
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      <a href="https://www.cdsa.ca/pages/home" target="_blank" rel="noopener noreferrer">CDSA</a>
                    </Button>
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      <a href="https://www.sdda.ca" target="_blank" rel="noopener noreferrer">SDDA</a>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </TabsContent>

            {/* Barn Hunt Content */}
            <TabsContent value="barn" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Hunting Instincts</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Barn Hunt is based on the traditional roles of many breeds in ridding farms, barns, crop storage areas, and homes of destructive vermin. 
                    It provides an outlet for dogs with vermin-hunting instincts to use their natural abilities in a safe, fun environment.
                  </p>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Dogs navigate a course of straw bales to find rats safely enclosed in aerated tubes. The rats are well-cared for and never harmed. 
                    It's a mental and physical game of hide-and-seek!
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      <a href="https://www.barnhunt.com/index.html" target="_blank" rel="noopener noreferrer">Barn Hunt Association</a>
                    </Button>
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      <a href="https://www.ratscanadadogsports.com/" target="_blank" rel="noopener noreferrer">RATS Canada</a>
                    </Button>
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl overflow-hidden shadow-xl aspect-video"
                >
                  <img src={barnImg} alt="Barn Hunt" className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </TabsContent>

            {/* Watersports Content */}
            <TabsContent value="water" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                 <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-xl aspect-video"
                >
                  <img src={waterImg} alt="Dock Diving" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="order-1 lg:order-2"
                >
                  <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Making a Splash</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    While Basenjis are often known for avoiding water, some love it! 
                    Canine Watersports Canada offers events like Dock Jumping, where dogs compete for distance or height by jumping from a dock into a pool of water.
                  </p>
                  
                  <div className="bg-muted/30 p-6 rounded-xl border border-border mb-6">
                    <h4 className="font-bold flex items-center gap-2 mb-2">
                      <Waves className="w-5 h-5 text-primary" />
                      Events Include
                    </h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Big Air (Distance Jumping)</li>
                      <li>Extreme Vertical (High Jump)</li>
                      <li>Speed Retrieve (Timed Swimming)</li>
                    </ul>
                  </div>

                  <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    <a href="https://www.caninewatersportscanada.com/" target="_blank" rel="noopener noreferrer">Canine Watersports Canada</a>
                  </Button>
                </motion.div>
              </div>
            </TabsContent>

          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Every Dog Needs a Job</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Engaging in sports builds confidence, provides exercise, and strengthens the bond between you and your dog.
            We encourage all our puppy families to explore these fun activities!
          </p>
          <Button asChild size="lg" variant="secondary" className="font-bold text-lg">
             <a href="/#contact">Ask Us About Getting Started</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
