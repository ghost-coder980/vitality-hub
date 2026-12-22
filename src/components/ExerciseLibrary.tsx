import { motion } from "framer-motion";
import { Play, Clock, Flame, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";

type Difficulty = "Beginner" | "Intermediate" | "Pro";

interface Workout {
  title: string;
  duration: string;
  calories: string;
  difficulty: Difficulty;
  thumbnail: string;
  category: string;
}

const difficultyStyles: Record<Difficulty, string> = {
  Beginner: "bg-accent/15 text-accent-foreground",
  Intermediate: "bg-primary/10 text-primary",
  Pro: "bg-destructive/10 text-destructive",
};

const workouts: Workout[] = [
  {
    title: "Full Body HIIT Blast",
    duration: "30 min",
    calories: "450 kcal",
    difficulty: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
    category: "HIIT",
  },
  {
    title: "Upper Body Strength",
    duration: "45 min",
    calories: "320 kcal",
    difficulty: "Intermediate",
    thumbnail: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop",
    category: "Strength",
  },
  {
    title: "Leg Day Destroyer",
    duration: "50 min",
    calories: "520 kcal",
    difficulty: "Pro",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    category: "Strength",
  },
  {
    title: "Morning Yoga Flow",
    duration: "25 min",
    calories: "180 kcal",
    difficulty: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
    category: "Flexibility",
  },
  {
    title: "Core & Abs Sculpt",
    duration: "20 min",
    calories: "280 kcal",
    difficulty: "Intermediate",
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    category: "Core",
  },
  {
    title: "Athletic Conditioning",
    duration: "60 min",
    calories: "650 kcal",
    difficulty: "Pro",
    thumbnail: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=400&fit=crop",
    category: "Conditioning",
  },
];

const ExerciseLibrary = () => {
  return (
    <section id="workouts" className="py-20 lg:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-display font-bold uppercase tracking-widest text-accent">Training</span>
          <h2 className="text-3xl lg:text-5xl font-display font-black text-foreground mt-2">
            Exercise Library
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Expert-led workout tutorials for every fitness level.
          </p>
        </motion.div>

        {/* Difficulty Filters */}
        <div className="flex justify-center gap-3 mb-10">
          {(["Beginner", "Intermediate", "Pro"] as Difficulty[]).map((level) => (
            <Button key={level} variant="outline" size="sm" className="font-display font-semibold text-xs">
              {level}
            </Button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((workout, i) => (
            <motion.div
              key={workout.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-lg border border-border overflow-hidden hover:shadow-[var(--card-shadow-hover)] transition-shadow duration-300"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={workout.thumbnail}
                  alt={workout.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
                  </div>
                </div>
                <span className={`absolute top-3 left-3 text-[11px] font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${difficultyStyles[workout.difficulty]}`}>
                  {workout.difficulty}
                </span>
              </div>

              <div className="p-5">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {workout.category}
                </span>
                <h3 className="font-display font-bold text-foreground text-lg mt-1">{workout.title}</h3>
                <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {workout.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" /> {workout.calories}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExerciseLibrary;
