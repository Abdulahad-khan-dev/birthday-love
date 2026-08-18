import { motion } from "framer-motion";
import { Heart, Sparkles, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

import "../styles/Ending.css";

function Ending() {
  const navigate = useNavigate();

  const floatingHearts = [
    { id: 1, left: "5%", delay: 0, duration: 8, size: 14 },
    { id: 2, left: "12%", delay: 2, duration: 10, size: 11 },
    { id: 3, left: "20%", delay: 4, duration: 7, size: 16 },
    { id: 4, left: "29%", delay: 1, duration: 9, size: 12 },
    { id: 5, left: "38%", delay: 3, duration: 11, size: 15 },
    { id: 6, left: "48%", delay: 0, duration: 8, size: 10 },
    { id: 7, left: "58%", delay: 3, duration: 10, size: 14 },
    { id: 8, left: "67%", delay: 1, duration: 8, size: 12 },
    { id: 9, left: "76%", delay: 4, duration: 11, size: 16 },
    { id: 10, left: "85%", delay: 2, duration: 9, size: 11 },
    { id: 11, left: "94%", delay: 5, duration: 8, size: 14 },
  ];

  return (
    <main className="ending-page">

      {/* ================================
          BACKGROUND
      ================================= */}

      <div className="ending-glow ending-glow-one" />
      <div className="ending-glow ending-glow-two" />
      <div className="ending-glow ending-glow-three" />

      {/* ================================
          STARS
      ================================= */}

      <div className="ending-stars">
        {Array.from({ length: 35 }).map((_, index) => (
          <span
            key={index}
            className="ending-star"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 53) % 100}%`,
              animationDelay: `${(index % 5) * 0.7}s`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      {/* ================================
          FLOATING HEARTS
      ================================= */}

      <div className="ending-hearts">
        {floatingHearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="ending-floating-heart"
            style={{
              left: heart.left,
              fontSize: `${heart.size}px`,
            }}
            initial={{
              y: "110vh",
              opacity: 0,
            }}
            animate={{
              y: "-15vh",
              opacity: [0, 0.7, 0.7, 0],
              rotate: [-10, 10, -10, 10],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* ================================
          TOP LABEL
      ================================= */}

      <motion.div
        className="ending-label"
        initial={{
          opacity: 0,
          y: -20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
      >
        <Sparkles size={14} />

        ONE LAST THING...

        <Sparkles size={14} />
      </motion.div>

      {/* ================================
          CONTENT
      ================================= */}

      <section className="ending-content">

        {/* HEART */}
        <motion.div
          className="ending-heart-icon"
          initial={{
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.5,
            duration: 1,
            type: "spring",
          }}
        >
          <Heart
            size={30}
            fill="currentColor"
          />
        </motion.div>

        {/* SMALL TEXT */}
        <motion.p
          className="ending-small-text"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.8,
            duration: 1,
          }}
        >
          FOR THE MOST BEAUTIFUL SOUL
        </motion.p>

        {/* HEADING */}
        <motion.h1
          initial={{
            opacity: 0,
            scale: 0.85,
            y: 30,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            delay: 1,
            duration: 1.2,
          }}
        >
          Happy
          <span>Birthday</span>
        </motion.h1>

        {/* NAME */}
        <motion.div
          className="ending-name"
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.5,
            duration: 1,
          }}
        >
          <span />

          <h2>My Beautiful Girl</h2>

          <span />
        </motion.div>

        {/* MESSAGE */}
        <motion.div
          className="ending-letter"
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.8,
            duration: 1,
          }}
        >
          <p>
            I don't know what the future holds,
            <br />
            but I know one thing...
          </p>

          <p className="ending-highlight">
            I want to see you smile
            <br />
            in every chapter of it.
          </p>

          <p>
            May this new year of your life bring you
            <br />
            everything your heart quietly wishes for.
          </p>
        </motion.div>

        {/* DIVIDER */}
        <motion.div
          className="ending-divider"
          initial={{
            opacity: 0,
            scaleX: 0,
          }}
          animate={{
            opacity: 1,
            scaleX: 1,
          }}
          transition={{
            delay: 2.7,
            duration: 0.8,
          }}
        >
          <Heart
            size={13}
            fill="currentColor"
          />
        </motion.div>

        {/* FINAL MESSAGE */}
        <motion.p
          className="final-love-text"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 3,
            duration: 1,
          }}
        >
          You are loved.

          <span>
            You are special.
          </span>

          <strong>
            You are my favorite person.
          </strong>
        </motion.p>

        {/* FINAL HEART */}
        <motion.div
          className="big-final-heart"
          initial={{
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: 1,
            scale: [1, 1.12, 1],
          }}
          transition={{
            delay: 3.5,
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <Heart
            size={38}
            fill="currentColor"
          />
        </motion.div>

        {/* RESTART */}
        <motion.button
          className="ending-restart"
          onClick={() => navigate("/")}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 4,
            duration: 0.8,
          }}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          <RotateCcw size={14} />

          EXPERIENCE IT AGAIN
        </motion.button>

      </section>

      {/* ================================
          FOOTER
      ================================= */}

      <motion.footer
        className="ending-footer"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 4.3,
        }}
      >
        <span />

        MADE WITH ALL MY HEART

        <span />
      </motion.footer>

    </main>
  );
}

export default Ending;