import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.02 } },
};

const charVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export function TypingText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <motion.span
      className={className}
      style={{ display: "inline-block", overflow: "hidden", whiteSpace: "pre-wrap" }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={containerVariants}
    >
      {text.split("").map((char, idx) => (
        <motion.span key={idx} variants={charVariants}>
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}
