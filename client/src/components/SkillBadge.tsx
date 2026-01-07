import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  icon?: React.ReactNode;
  delay: number;
}

export function SkillBadge({ name, icon, delay }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: delay * 0.05 }}
      whileHover={{ y: -5, borderColor: "rgba(124, 58, 237, 0.5)" }}
      className="flex items-center gap-2 px-4 py-3 bg-secondary/30 border border-border rounded-xl backdrop-blur-sm shadow-sm hover:shadow-md transition-all cursor-default"
    >
      {icon && <span className="text-primary">{icon}</span>}
      <span className="font-medium text-foreground">{name}</span>
    </motion.div>
  );
}
