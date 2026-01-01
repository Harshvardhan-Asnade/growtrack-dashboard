import { motion } from 'framer-motion';

interface ProgressOrbProps {
  score: number;
  completed: number;
  total: number;
  isPerfect?: boolean;
}

const ProgressOrb = ({ score, completed, total, isPerfect = false }: ProgressOrbProps) => {
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div 
      className={`relative flex items-center justify-center ${isPerfect ? 'perfect-day-glow rounded-full' : ''}`}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl scale-110" />
      
      <svg width="180" height="180" className="progress-ring -rotate-90">
        {/* Background circle */}
        <circle
          cx="90"
          cy="90"
          r="70"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="8"
          className="opacity-30"
        />
        
        {/* Progress circle */}
        <motion.circle
          cx="90"
          cy="90"
          r="70"
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        />
        
        {/* Gradient definition */}
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(160 84% 50%)" />
            <stop offset="100%" stopColor="hsl(180 70% 45%)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center content */}
      <div className="absolute flex flex-col items-center justify-center">
        <motion.span 
          className="text-4xl font-bold text-gradient"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {score}
        </motion.span>
        <span className="text-xs text-muted-foreground mt-1">
          {completed} of {total} done
        </span>
        {isPerfect && (
          <motion.span 
            className="text-[10px] font-medium text-primary mt-1.5 uppercase tracking-wider"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            ✨ Perfect Day
          </motion.span>
        )}
      </div>
    </motion.div>
  );
};

export default ProgressOrb;
