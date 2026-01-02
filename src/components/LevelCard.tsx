import { motion } from 'framer-motion';
import { Zap, Trophy, Target } from 'lucide-react';

interface LevelCardProps {
  stats?: {
    level: number;
    xp: number;
    maxXp: number;
  };
  level?: number;
  xp?: number;
  maxXp?: number;
}

const LevelCard = ({ stats, level = 1, xp = 0, maxXp = 1000 }: LevelCardProps) => {
  const currentLevel = stats?.level || level;
  const currentXp = stats?.xp || xp;
  const currentMaxXp = stats?.maxXp || maxXp;

  const progress = (currentXp / currentMaxXp) * 100;

  const levelTitles: Record<number, string> = {
    1: 'Beginner',
    2: 'Apprentice',
    3: 'Consistent',
    4: 'Dedicated',
    5: 'Master',
  };

  return (
    <motion.div
      className="bento-card bg-gradient-to-br from-primary/5 via-card to-warning/5 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />

      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-warning flex items-center justify-center shadow-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Discipline Level</p>
              <p className="text-lg font-bold text-foreground">Level {currentLevel}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Rank</p>
            <p className="text-sm font-semibold text-primary">{levelTitles[currentLevel] || 'Hero'}</p>
          </div>
        </div>

        {/* XP Progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Progress to Level {currentLevel + 1}</span>
            <span className="font-medium text-foreground">{currentXp}/{currentMaxXp} XP</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-warning"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </div>
        </div>

        {/* Mini achievements */}
        <div className="flex items-center gap-2 mt-3">
          <div className="flex items-center gap-1 px-2 py-1 bg-success/10 rounded-full">
            <Trophy className="w-3 h-3 text-success" />
            <span className="text-[10px] font-medium text-success">12 Badges</span>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 rounded-full">
            <Target className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-medium text-primary">85% Goals</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LevelCard;
