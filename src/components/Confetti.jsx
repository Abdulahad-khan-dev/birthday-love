import { motion } from "framer-motion";

function Confetti() {
  const pieces = Array.from({ length: 45 });

  return (
    <div className="confetti-container">
      {pieces.map((_, index) => (
        <motion.span
          key={index}
          className="confetti-piece"
          initial={{
            y: "-10vh",
            x: `${(index * 17) % 100}vw`,
            rotate: 0,
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            rotate: 720,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 4 + (index % 4),
            delay: (index % 10) * 0.12,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{
            left: `${(index * 23) % 100}%`,
          }}
        />
      ))}
    </div>
  );
}

export default Confetti;