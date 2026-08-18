import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "../styles/Letter.css";

function Letter() {
  const navigate = useNavigate();

  return (
    <main className="letter-page">

      {/* =========================
          BACKGROUND
      ========================= */}

      <div className="letter-glow letter-glow-one" />
      <div className="letter-glow letter-glow-two" />
      <div className="letter-glow letter-glow-three" />


      {/* =========================
          FLOATING HEARTS
      ========================= */}

      <div className="letter-hearts">

        {Array.from({ length: 14 }).map((_, index) => (
          <motion.span
            key={index}
            className={`letter-floating-heart heart-${index + 1}`}
            animate={{
              y: [0, -18, 0],
              x: [0, index % 2 === 0 ? 8 : -8, 0],
              opacity: [0.2, 0.7, 0.2],
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 4 + (index % 3),
              repeat: Infinity,
              delay: index * 0.3,
              ease: "easeInOut",
            }}
          >
            ♥
          </motion.span>
        ))}

      </div>


      {/* =========================
          TOP NAVIGATION
      ========================= */}

      <header className="letter-header">

        <motion.button
          className="letter-back-button"
          onClick={() => navigate("/memories")}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.94 }}
        >
          <ArrowLeft size={16} />
          BACK TO MEMORIES
        </motion.button>


        <div className="letter-header-label">

          <Sparkles size={13} />

          A LETTER FROM MY HEART

          <Sparkles size={13} />

        </div>

      </header>


      {/* =========================
          PAGE INTRO
      ========================= */}

      <section className="letter-intro">

        <motion.p
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          ✦ WORDS I COULD NEVER SAY ENOUGH ✦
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
          A Letter
          <span>For You</span>
        </motion.h1>


        <motion.div
          className="letter-intro-heart"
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
            type: "spring",
          }}
        >
          <Heart
            size={17}
            fill="currentColor"
          />
        </motion.div>

      </section>


      {/* =========================
          LETTER
      ========================= */}

      <section className="letter-wrapper">

        <motion.div
          className="letter-paper"
          initial={{
            opacity: 0,
            y: 70,
            rotateX: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
            rotateX: 0,
          }}
          transition={{
            duration: 1.2,
            delay: 0.4,
            ease: "easeOut",
          }}
        >

          {/* Paper glow */}

          <div className="paper-glow" />


          {/* Decorative corners */}

          <div className="paper-corner corner-top-left" />
          <div className="paper-corner corner-top-right" />
          <div className="paper-corner corner-bottom-left" />
          <div className="paper-corner corner-bottom-right" />


          {/* Letter content */}

          <div className="letter-content">

            <motion.div
              className="letter-small-heart"
              initial={{
                opacity: 0,
                scale: 0,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 1,
                type: "spring",
              }}
            >
              <Heart
                size={19}
                fill="currentColor"
              />
            </motion.div>


            <motion.p
              className="letter-greeting"
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.9,
                duration: 0.7,
              }}
            >
              My Beautiful Girl,
            </motion.p>


            <motion.div
              className="letter-body"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 1.2,
                duration: 1,
              }}
            >

              <p>
                I don't think there are enough words in
                this world to explain how special you are
                to me.
              </p>

              <p>
                But today, on your birthday, I just want
                you to know that having you in my life is
                one of the most beautiful things that ever
                happened to me.
              </p>

              <p>
                You have a way of making ordinary moments
                feel magical. Your smile, your little
                expressions, your kindness, and even the
                smallest things you do have a place in my
                heart.
              </p>

              <p>
                I hope this new year of your life brings
                you everything your heart wishes for.
                I hope you smile more, dream bigger, and
                always remember just how precious you are.
              </p>

              <p>
                And whenever life feels difficult, I hope
                you remember that there is someone who
                will always be cheering for your happiness.
              </p>

            </motion.div>


            <motion.div
              className="letter-divider"
              initial={{
                width: 0,
              }}
              animate={{
                width: "100%",
              }}
              transition={{
                delay: 2,
                duration: 1,
              }}
            >
              <Heart
                size={13}
                fill="currentColor"
              />
            </motion.div>


            <motion.p
              className="letter-ending"
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 2.2,
                duration: 0.8,
              }}
            >
              Happy Birthday to the girl who makes
              my world a little more beautiful.
            </motion.p>


            <motion.div
              className="letter-signature"
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 2.5,
                duration: 0.8,
              }}
            >

              <span>With all my heart,</span>

              <strong>
                Yours Always
              </strong>

              <Heart
                size={15}
                fill="currentColor"
              />

            </motion.div>

          </div>

        </motion.div>

      </section>


      {/* =========================
          CONTINUE BUTTON
      ========================= */}

      <motion.div
        className="letter-next"
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 3,
          duration: 0.8,
        }}
      >

        <button
          onClick={() => navigate("/reasons")}
        >

          <Sparkles size={15} />

          MORE REASONS I LOVE YOU

          <ArrowRight size={15} />

        </button>

      </motion.div>


      {/* =========================
          BOTTOM TEXT
      ========================= */}

      <div className="letter-bottom">

        <span />

        <Heart
          size={11}
          fill="currentColor"
        />

        <p>
          WRITTEN WITH LOVE
        </p>

        <Heart
          size={11}
          fill="currentColor"
        />

        <span />

      </div>

    </main>
  );
}

export default Letter;