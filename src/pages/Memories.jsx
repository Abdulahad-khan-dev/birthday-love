import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Sparkles,
  ArrowRight
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "../styles/Memories.css";

function Memories() {
  const navigate = useNavigate();

  const memories = [
    {
      image: "/images/memory1.jpg",
      title: "The Beginning",
      text: "Some moments become special without us even realizing it.",
    },
    {
      image: "/images/memory2.jpg",
      title: "That Smile",
      text: "One smile from you can make an ordinary day beautiful.",
    },
    {
      image: "/images/memory3.jpg",
      title: "Our Little World",
      text: "The best memories are the ones where it feels like just us.",
    },
    {
      image: "/images/memory4.jpg",
      title: "Beautiful Moments",
      text: "Every little moment with you deserves a place in my heart.",
    },
  ];

  return (
    <main className="memories-page">

      {/* Background */}

      <div className="memories-glow memories-glow-one" />

      <div className="memories-glow memories-glow-two" />


      {/* Stars */}

      <div className="memory-stars">

        {Array.from({ length: 30 }).map(
          (_, index) => (
            <span
              key={index}
              style={{
                left: `${(index * 37) % 100}%`,
                top: `${(index * 61) % 100}%`,
                animationDelay:
                  `${(index % 5) * 0.6}s`,
              }}
            />
          )
        )}

      </div>


      {/* Header */}

      <header className="memories-header">

        <motion.button
          className="back-button"
          onClick={() => navigate("/")}
          whileHover={{
            x: -4,
          }}
          whileTap={{
            scale: 0.94,
          }}
        >
          <ArrowLeft size={17} />
          BACK
        </motion.button>


        <motion.div
          className="memories-label"
          initial={{
            opacity: 0,
            y: -15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
        >
          <Sparkles size={14} />

          OUR LITTLE MEMORIES

          <Sparkles size={14} />
        </motion.div>

      </header>


      {/* Intro */}

      <section className="memories-intro">

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          ✦ A FEW MOMENTS I NEVER WANT TO FORGET ✦
        </motion.p>


        <motion.h1
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
          }}
        >
          Our
          <span>Memories</span>
        </motion.h1>


        <motion.div
          className="memory-heart"
          initial={{
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.6,
            type: "spring",
          }}
        >
          <Heart
            size={18}
            fill="currentColor"
          />
        </motion.div>

      </section>


      {/* Memory Cards */}

      <section className="memories-grid">

        {memories.map(
          (memory, index) => (
            <motion.article
              className="memory-card"
              key={memory.title}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
              }}
            >

              <div className="memory-image">

                <img
                  src={memory.image}
                  alt={memory.title}
                />

                <div className="memory-image-overlay" />

                <span className="memory-number">
                  0{index + 1}
                </span>

              </div>


              <div className="memory-content">

                <h2>
                  {memory.title}
                </h2>

                <div className="memory-line" />

                <p>
                  {memory.text}
                </p>

              </div>


              <Heart
                className="card-heart"
                size={16}
                fill="currentColor"
              />

            </motion.article>
          )
        )}

      </section>


      {/* Bottom */}

      <motion.div
        className="memories-bottom"
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{
          once: true,
        }}
      >

        <span />

        <Heart
          size={13}
          fill="currentColor"
        />

        <p>
          AND MANY MORE MEMORIES TO COME
        </p>

        <Heart
          size={13}
          fill="currentColor"
        />

        <span />

      </motion.div>


      {/* Continue */}

     {/* =========================
    CONTINUE BUTTON
========================= */}

<motion.button
  className="continue-button"
  onClick={() => navigate("/letter")}
  whileHover={{
    scale: 1.05,
    boxShadow:
      "0 0 30px rgba(230, 100, 155, 0.25)",
  }}
  whileTap={{
    scale: 0.95,
  }}
>
  <Sparkles size={16} />

  <span>THERE'S MORE</span>

  <ArrowRight size={16} />
</motion.button>
    </main>
  );
}

export default Memories;