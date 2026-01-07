import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  align?: "left" | "center";
}

export function SectionHeading({ title, subtitle, align = "center" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-2 block">
        {subtitle}
      </span>
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
        {title}
      </h2>
      <div
        className={`mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
