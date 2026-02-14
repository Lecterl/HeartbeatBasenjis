import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Trophy, Timer, Flag } from "lucide-react";

import racing1 from "@assets/Racing_1771103549174.jpg";
import racing2 from "@assets/Racing_2_1771103549174.jpg";
import racing5 from "@assets/Racing_5_1771103549174.jpg";
import racing6 from "@assets/Racing_6_1771103549174.jpg";
import racing17 from "@assets/Racing_1771103549174.jpg";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Racing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden flex items-center justify-center bg-secondary/90 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={racing2}
            alt="Basenji racing"
            className="w-full h-full object-cover opacity-30 grayscale mix-blend-multiply"
          />
        </div>
        <div className="container relative z-10 px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-primary text-white border-none text-md px-4 py-1">Fast & Furious</Badge>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
              Lure Coursing & Racing
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">
              Basenjis are natural hunters with an incredible drive to chase. 
              Discover the exciting world of sighthound performance sports.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="coursing" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="grid w-full max-w-3xl grid-cols-1 md:grid-cols-3 h-auto p-1 bg-muted/50 rounded-full">
                <TabsTrigger value="coursing" className="rounded-full py-3 text-base font-serif data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
                  Lure Coursing
                </TabsTrigger>
                <TabsTrigger value="sprinter" className="rounded-full py-3 text-base font-serif data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
                  Sprinter (CKC)
                </TabsTrigger>
                <TabsTrigger value="cara" className="rounded-full py-3 text-base font-serif data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
                  Racing (CARA)
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Lure Coursing Content */}
            <TabsContent value="coursing" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">The Thrill of the Hunt</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Lure coursing is a performance event designed to simulate the chase of live game. 
                    Dogs chase a plastic bag (the "lure") on a course that involves twists, turns, and varying terrain, 
                    mimicking the unpredictable path of a fleeing rabbit.
                  </p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start gap-3">
                      <Flag className="w-6 h-6 text-primary shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold">The Course</h4>
                        <p className="text-sm text-muted-foreground">Typically 600-1000 yards with multiple pulleys creating sharp turns.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Trophy className="w-6 h-6 text-primary shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold">Judging Criteria</h4>
                        <p className="text-sm text-muted-foreground">Scored on Speed, Agility, Endurance, Enthusiasm, and Follow.</p>
                      </div>
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    <a href="http://www.csfa.info/aboutlc.htm" target="_blank" rel="noopener noreferrer">Learn More at CSFA</a>
                  </Button>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl overflow-hidden shadow-xl"
                >
                  <img src={racing5} alt="Lure coursing turn" className="w-full h-auto object-cover" />
                </motion.div>
              </div>
            </TabsContent>

            {/* Sprinter Content */}
            <TabsContent value="sprinter" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                 <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-xl"
                >
                  <img src={racing6} alt="Sprinter start line" className="w-full h-auto object-cover" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="order-1 lg:order-2"
                >
                  <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Need for Speed</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Unlike the winding path of lure coursing, the CKC Sprinter event is all about raw speed. 
                    It is a 100-meter straight dash where dogs run individually against the clock.
                  </p>
                  
                  <div className="bg-muted/30 p-6 rounded-xl border border-border mb-6">
                    <h4 className="font-bold flex items-center gap-2 mb-2">
                      <Timer className="w-5 h-5 text-primary" />
                      How it works
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Your dog's time is converted into Kilometers Per Hour (KPH). 
                      Points are awarded based on the handicap system for their height. 
                      It's a fantastic entry-level sport open to all dogs!
                    </p>
                  </div>

                  <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    <a href="https://www.ckc.ca/en/Events/Overview-of-Events/Sprinter" target="_blank" rel="noopener noreferrer">CKC Sprinter Rules</a>
                  </Button>
                </motion.div>
              </div>
            </TabsContent>

            {/* CARA Racing Content */}
            <TabsContent value="cara" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Oval Track Racing</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    The Canadian Amateur Racing Association (CARA) organizes sprint racing for sighthounds. 
                    Unlike lure coursing which simulates a hunt in a field, racing takes place on a flat, graded track (often oval or straight).
                  </p>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Dogs race in groups (typically 4-6 dogs) starting from boxes, chasing a lure on a rail or drag line. 
                    It is an intense display of pure athletic ability and pack instinct.
                  </p>
                  <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    <a href="http://www.cararacing.com/" target="_blank" rel="noopener noreferrer">Visit CARA Racing</a>
                  </Button>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl overflow-hidden shadow-xl"
                >
                  <img src={racing17} alt="Group racing" className="w-full h-auto object-cover" />
                </motion.div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Ready to Run?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Basenjis thrive when they have a job to do. Whether it's chasing a lure or sprinting for a title, 
            we can help you get started in these amazing sports.
          </p>
          <Button asChild size="lg" variant="secondary" className="font-bold text-lg">
             <a href="/#contact">Contact Us to Learn More</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
