import { motion } from 'framer-motion';
import { Link2, ExternalLink } from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  icon: string;
  color: string;
  connected: boolean;
}

const integrations: Integration[] = [
  { id: 'spotify', name: 'Spotify', icon: '🎵', color: 'bg-green-500', connected: false },
  { id: 'strava', name: 'Strava', icon: '🏃', color: 'bg-orange-500', connected: true },
  { id: 'notion', name: 'Notion', icon: '📝', color: 'bg-gray-800', connected: false },
];

const IntegrationsCard = () => {
  return (
    <motion.div 
      className="bento-card bg-gradient-to-br from-rose-50 to-orange-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.45 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Link2 className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">More Integrations</h3>
        <span className="text-xs text-muted-foreground ml-auto">23+ apps</span>
      </div>

      <div className="space-y-2">
        {integrations.map((integration, index) => (
          <motion.div
            key={integration.id}
            className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/50 transition-colors cursor-pointer group"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.05 }}
          >
            <span className="text-lg">{integration.icon}</span>
            <span className="text-sm font-medium text-foreground flex-1">{integration.name}</span>
            {integration.connected ? (
              <span className="text-[10px] font-medium text-success bg-success/10 px-2 py-0.5 rounded-full">
                Connected
              </span>
            ) : (
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default IntegrationsCard;
