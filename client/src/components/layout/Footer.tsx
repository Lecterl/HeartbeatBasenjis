import { Heart, Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary text-primary-foreground p-2 rounded-full">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <span className="text-2xl font-serif font-bold">Heartbeat Basenjis</span>
            </div>
            <p className="text-secondary-foreground/80 leading-relaxed max-w-sm">
              Breeding happy, healthy, and beautiful Basenjis with love and dedication. 
              Our dogs are family first, show dogs second.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#puppies" className="hover:text-white transition-colors">Available Puppies</a></li>
              <li><a href="#dogs" className="hover:text-white transition-colors">Our Dogs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 opacity-70" />
                <span>Portland, Oregon</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 opacity-70" />
                <a href="mailto:hello@heartbeatbasenjis.com" className="hover:text-white transition-colors">
                  hello@heartbeatbasenjis.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 opacity-70" />
                <span>(555) 123-4567</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} Heartbeat Basenjis. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
