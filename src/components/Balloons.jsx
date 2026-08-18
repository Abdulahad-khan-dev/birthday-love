import { motion } from "framer-motion";

function Balloons() {
  const balloons = [
    { id: 1, left: "5%", color: "#e98eaf", delay: 0 },
    { id: 2, left: "15%", color: "#8fa8e8", delay: 2 },
    { id: 3, left: "28%", color: "#d98ac0", delay: 4 },
    { id: 4, left: "42%", color: "#f0a4b8", delay: 1 },
    { id: 5, left: "57%", color: "#8eb9d0", delay: 3 },
    { id: 6, left: "70%", color: "#c995d8", delay: 5 },
    { id: 7, left: "82%", color: "#ed91a9", delay: 2 },
    { id: 8, left: "94%", color: "#9aa9df", delay: 4 },
  ];

  return (
    <div className="birthday-balloons">
      {balloons.map((balloon) => (
        <motion.div
          key={balloon.id}
          className="birthday-balloon"
          style={{
            left: balloon.left,
          }}
          initial={{
            y: "110vh",
            opacity: 0,
          }}
          animate={{
            y: "-120vh",
            opacity: [0, 1, 1, 0],
            rotate: [-7, 7, -5, 5, 0],
          }}
          transition={{
            duration: 14,
            delay: balloon.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div
            className="balloon-body"
            style={{
              background: balloon.color,
            }}
          />

          <div className="balloon-string" />
        </motion.div>
      ))}
    </div>
  );
}

export default Balloons;