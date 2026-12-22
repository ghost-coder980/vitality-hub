import { motion } from "framer-motion";
import { Clock, Flame, Leaf, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const mealPlans = [
  {
    title: "Lean Muscle Builder",
    meals: "6 meals/day",
    calories: "2,800 kcal",
    type: "High Protein",
    color: "bg-primary/10 text-primary",
    description: "Designed for athletes in a building phase with optimal macro ratios.",
  },
  {
    title: "Clean Cut Protocol",
    meals: "5 meals/day",
    calories: "1,900 kcal",
    type: "Low Carb",
    color: "bg-accent/15 text-accent-foreground",
    description: "Strategic deficit plan preserving muscle while maximizing fat loss.",
  },
  {
    title: "Plant-Based Power",
    meals: "5 meals/day",
    calories: "2,400 kcal",
    type: "Vegan",
    color: "bg-secondary text-secondary-foreground",
    description: "Complete plant nutrition meeting all essential amino acid requirements.",
  },
];

const tips = [
  { icon: Clock, title: "Meal Timing", text: "Eat within 30 min post-workout for optimal recovery." },
  { icon: Flame, title: "Metabolic Boost", text: "Start your day with protein to fire up metabolism." },
  { icon: Leaf, title: "Micronutrients", text: "Prioritize leafy greens for vitamins and minerals." },
];

const DietHub = () => {
  return (
    <section id="diet" className="py-20 lg:py-28 bg-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-display font-bold uppercase tracking-widest text-accent">Nutrition</span>
          <h2 className="text-3xl lg:text-5xl font-display font-black text-foreground mt-2">
            Healthy Diet Hub
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Science-backed meal plans and nutrition tips to complement your training.
          </p>
        </motion.div>

        {/* Quick Tips */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {tips.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-5 rounded-lg bg-background border border-border"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">{title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Meal Plan Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {mealPlans.map((plan, i) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-background rounded-lg border border-border p-6 hover:shadow-[var(--card-shadow-hover)] transition-shadow duration-300"
            >
              <span className={`inline-block text-xs font-display font-bold uppercase tracking-wider px-3 py-1 rounded-full ${plan.color}`}>
                {plan.type}
              </span>
              <h3 className="text-xl font-display font-bold text-foreground mt-4">{plan.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              <div className="flex gap-4 mt-4 text-sm text-muted-foreground">
                <span>{plan.meals}</span>
                <span>•</span>
                <span>{plan.calories}</span>
              </div>
              <Button variant="ghost" className="mt-4 gap-1 font-display font-semibold text-primary p-0 h-auto hover:bg-transparent hover:gap-2 transition-all">
                View Plan <ChevronRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DietHub;
