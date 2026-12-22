import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import avatar1 from "@/assets/testimonial-1.jpg";
import avatar2 from "@/assets/testimonial-2.jpg";
import avatar3 from "@/assets/testimonial-3.jpg";
import avatar4 from "@/assets/testimonial-4.jpg";

const testimonials = [
  {
    name: "Marcus Rivera",
    role: "Competitive Bodybuilder",
    avatar: avatar1,
    rating: 5,
    text: "VitalFuel's Whey Protein is hands-down the cleanest I've ever tried. No bloating, incredible taste, and my recovery times have dropped significantly. This is my go-to brand now.",
  },
  {
    name: "Sarah Chen",
    role: "CrossFit Athlete",
    avatar: avatar2,
    rating: 5,
    text: "The Pre-Workout Ignite gives me laser focus without the jitters. I've PR'd three times since switching. The ingredient transparency is what sold me — no proprietary blends, just science.",
  },
  {
    name: "David Thompson",
    role: "Marathon Runner",
    avatar: avatar3,
    rating: 5,
    text: "As an endurance athlete, recovery is everything. The BCAA Complex has been a game-changer for my training. I bounce back faster and feel less sore after my long runs.",
  },
  {
    name: "Emily Walsh",
    role: "Yoga Instructor & Nutritionist",
    avatar: avatar4,
    rating: 4,
    text: "I recommend VitalFuel to all my clients. The clean-label approach aligns perfectly with a whole-foods philosophy. Their Creatine Monohydrate is pure, effective, and affordable.",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
    },
    []
  );

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const t = testimonials[current];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 120 : -120, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -120 : 120, opacity: 0 }),
  };

  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-display font-bold uppercase tracking-widest text-accent">
            Testimonials
          </span>
          <h2 className="text-3xl lg:text-5xl font-display font-black text-foreground mt-2">
            Trusted by Athletes
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            See why thousands of athletes and fitness enthusiasts choose VitalFuel.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="min-h-[320px] sm:min-h-[280px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="w-full"
              >
                <div className="bg-card rounded-xl border border-border p-8 sm:p-10 shadow-[var(--card-shadow)] relative">
                  <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />

                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                    />
                    <div>
                      <h4 className="font-display font-bold text-foreground">{t.name}</h4>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>

                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < t.rating ? "fill-accent text-accent" : "text-border"}`}
                      />
                    ))}
                  </div>

                  <p className="text-foreground/80 leading-relaxed font-body">{t.text}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10"
              onClick={() => paginate(-1)}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === current ? "bg-primary" : "bg-border hover:bg-muted-foreground/40"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10"
              onClick={() => paginate(1)}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
