import { motion } from 'framer-motion';
import { Trophy, Sparkles } from 'lucide-react';
import { useHabits } from '@/hooks/useHabits';
import { useAchievements, Badge } from '@/hooks/useAchievements';

const AchievementsCard = () => {
  const { habits, logs } = useHabits();
  const badges = useAchievements(habits, logs);

  const getRarityStyles = (rarity: Badge['rarity'], unlocked: boolean) => {
    if (!unlocked) return 'bg-muted/50 text-muted-foreground border-border';

    switch (rarity) {
      case 'legendary':
        return 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-500 border-amber-500/50 shadow-amber-500/20';
      case 'epic':
        return 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-500 border-purple-500/50 shadow-purple-500/20';
      case 'rare':
        return 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-500 border-blue-500/50 shadow-blue-500/20';
      default:
        return 'bg-gradient-to-br from-emerald-500/20 to-green-500/20 text-emerald-500 border-emerald-500/50';
    }
  };

  const getRarityLabel = (rarity: Badge['rarity']) => {
    const colors = {
      common: 'text-emerald-500',
      rare: 'text-blue-500',
      epic: 'text-purple-500',
      legendary: 'text-amber-500'
    };
    return colors[rarity];
  };

  const unlockedBadges = badges.filter(b => b.unlocked);
  const inProgressBadges = badges.filter(b => !b.unlocked);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-2xl p-4 border border-border shadow-sm h-full"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h3 className="font-semibold text-foreground">Achievements</h3>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Sparkles className="w-3 h-3" />
          <span>{unlockedBadges.length}/{badges.length} Unlocked</span>
        </div>
      </div>

      {/* Unlocked Badges */}
      <div className="mb-4">
        <p className="text-xs text-muted-foreground mb-2 font-medium">Unlocked</p>
        <div className="grid grid-cols-3 gap-2">
          {unlockedBadges.length === 0 && (
            <div className="col-span-3 text-center py-4 text-xs text-muted-foreground italic">
              Keep going to unlock badges!
            </div>
          )}
          {unlockedBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.1, type: 'spring' }}
              className={`relative p-3 rounded-xl border ${getRarityStyles(badge.rarity, true)} shadow-lg cursor-pointer hover:scale-105 transition-transform group`}
              title={badge.description}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-1">{badge.icon}</div>
                <p className="text-[10px] font-medium leading-tight">{badge.name}</p>
                <p className={`text-[8px] capitalize ${getRarityLabel(badge.rarity)}`}>{badge.rarity}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* In Progress */}
      <div>
        <p className="text-xs text-muted-foreground mb-2 font-medium">In Progress</p>
        <div className="space-y-2">
          {inProgressBadges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center gap-3 p-2 rounded-xl bg-muted/30 border border-border"
            >
              <div className={`p-2 rounded-lg ${getRarityStyles(badge.rarity, false)}`}>
                {badge.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-foreground truncate">{badge.name}</p>
                  <span className={`text-[10px] capitalize ${getRarityLabel(badge.rarity)}`}>{badge.rarity}</span>
                </div>
                {badge.maxProgress && (
                  <div className="mt-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(Math.min(badge.progress || 0, badge.maxProgress) / badge.maxProgress) * 100}%` }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                )}
                {badge.maxProgress ? (
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {badge.progress}/{badge.maxProgress}
                  </p>
                ) : (
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    Locked
                  </p>
                )}

              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AchievementsCard;
