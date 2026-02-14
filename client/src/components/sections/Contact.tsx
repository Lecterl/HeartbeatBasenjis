import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Let's Start a Conversation
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Whether you're ready to add a Basenji to your family or just have questions about the breed, 
              we'd love to hear from you.
            </p>
            
            <div className="space-y-6">
              <div className="p-6 bg-white rounded-xl shadow-sm border border-border">
                <h3 className="font-bold text-lg mb-2">General Inquiries</h3>
                <p className="text-muted-foreground">For questions about the breed or our kennel.</p>
                <a href="mailto:Heartbeatbasenjis@gmail.com" className="text-primary font-medium hover:underline mt-2 block">
                  Heartbeatbasenjis@gmail.com
                </a>
                <a href="tel:613-329-1998" className="text-primary font-medium hover:underline mt-1 block">
                  613-329-1998
                </a>
              </div>
              
              <div className="p-6 bg-white rounded-xl shadow-sm border border-border">
                <h3 className="font-bold text-lg mb-2">Location</h3>
                <p className="text-muted-foreground">
                  509 Dewey Road<br/>
                  Stone Mills, Ontario, K0K 3N0<br/>
                  Visits are by appointment only.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 shadow-xl border-none">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <Input placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <Input placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input type="email" placeholder="jane@example.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Interest</label>
                  <select className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option>Upcoming Puppy</option>
                    <option>Breed Information</option>
                    <option>Stud Service</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea 
                    placeholder="Tell us about yourself and why you're interested in a Basenji..." 
                    className="min-h-[120px]"
                  />
                </div>

                <Button className="w-full py-6 text-lg font-bold">
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
