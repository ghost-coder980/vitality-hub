import { motion } from "framer-motion";
import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import productProtein from "@/assets/product-protein.png";
import productBcaa from "@/assets/product-bcaa.png";
import productPreworkout from "@/assets/product-preworkout.png";
import productCreatine from "@/assets/product-creatine.png";

const products = [
  {
    name: "Premium Whey Protein",
    category: "Protein",
    price: 49.99,
    rating: 4.9,
    reviews: 1243,
    image: productProtein,
    tag: "Best Seller",
  },
  {
    name: "BCAA Complex",
    category: "Amino Acids",
    price: 34.99,
    rating: 4.8,
    reviews: 876,
    image: productBcaa,
    tag: null,
  },
  {
    name: "Pre-Workout Ignite",
    category: "Pre-Workout",
    price: 39.99,
    rating: 4.7,
    reviews: 654,
    image: productPreworkout,
    tag: "New",
  },
  {
    name: "Creatine Monohydrate",
    category: "Creatine",
    price: 29.99,
    rating: 4.9,
    reviews: 1567,
    image: productCreatine,
    tag: null,
  },
];

const ProductGrid = () => {
  const { addItem } = useCart();

  return (
    <section id="shop" className="py-20 lg:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-display font-bold uppercase tracking-widest text-accent">Shop</span>
          <h2 className="text-3xl lg:text-5xl font-display font-black text-foreground mt-2">
            Premium Supplements
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Lab-tested, clean-label formulas designed for peak performance.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-card rounded-lg border border-border p-4 hover:shadow-[var(--card-shadow-hover)] transition-shadow duration-300"
            >
              {product.tag && (
                <span className="absolute top-3 right-3 text-[11px] font-display font-bold uppercase tracking-wider bg-primary text-primary-foreground px-2.5 py-1 rounded-full z-10">
                  {product.tag}
                </span>
              )}
              <div className="aspect-square bg-secondary rounded-md mb-4 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-3/4 h-3/4 object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {product.category}
              </span>
              <h3 className="font-display font-bold text-foreground mt-1">{product.name}</h3>
              <div className="flex items-center gap-1 mt-2">
                <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                <span className="text-xs text-muted-foreground">({product.reviews})</span>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xl font-display font-black text-foreground">
                  ${product.price}
                </span>
                <Button
                  size="sm"
                  className="gap-1.5 font-display font-semibold"
                  onClick={() => addItem({ id: product.name, name: product.name, price: product.price, image: product.image })}
                >
                  <ShoppingCart className="w-3.5 h-3.5" /> Add
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
