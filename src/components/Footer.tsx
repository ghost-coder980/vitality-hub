import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer id="about" className="bg-foreground text-primary-foreground/70 py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 font-display font-extrabold text-xl text-primary-foreground mb-4">
              <Leaf className="w-5 h-5" />
              VitalFuel
            </a>
            <p className="text-sm leading-relaxed">
              Premium, science-backed supplements for athletes who demand the best. Clean labels, proven results.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-primary-foreground mb-4 text-sm uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Protein</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Pre-Workout</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Amino Acids</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Creatine</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-primary-foreground mb-4 text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Diet Plans</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Workout Library</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-primary-foreground mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm">
          © 2026 VitalFuel. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
