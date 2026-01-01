import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const quotes = [
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "Unknown" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "The secret of your success is determined by your daily agenda.", author: "John C. Maxwell" },
];

const QuoteCard = () => {
  const today = new Date();
  const quoteIndex = today.getDate() % quotes.length;
  const quote = quotes[quoteIndex];

  return (
    <motion.div 
      className="bento-card bg-gradient-to-br from-primary/10 via-card to-accent/10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.45 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-xs font-medium text-primary uppercase tracking-wide">Daily Motivation</span>
      </div>
      
      <p className="text-sm text-foreground leading-relaxed italic mb-2">
        "{quote.text}"
      </p>
      <p className="text-xs text-muted-foreground">— {quote.author}</p>
    </motion.div>
  );
};

export default QuoteCard;
