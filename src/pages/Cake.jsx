import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Confetti from "../components/Confetti";
import "../styles/Cake.css";

function Cake() {
  const navigate = useNavigate();

  const [candlesOn, setCandlesOn] = useState(true);
  const [wishMade, setWishMade] = useState(false);

  const balloons = Array.from({ length: 12 });

  const handleWish = () => {
    setCandlesOn(false);

    setTimeout(() => {
      setWishMade(true);
    }, 1200);
  };

  return (
    <main className="cake-page">
<Confetti />
      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div className="cake-bg-glow glow-a" />
      <div className="cake-bg-glow glow-b" />
      <div className="cake-bg-glow glow-c" />

      {/* =========================================
          FLOATING BALLOONS
      ========================================= */}

      <div className="cake-floating-balloons">
        {balloons.map((_, index) => (
          <motion.div
            key={index}
            className={`floating-balloon balloon-${index + 1}`}
            initial={{
              y: "110vh",
              opacity: 0,
            }}
            animate={{
              y: "-120vh",
              opacity: [0, 0.75, 0.75, 0],
              rotate: [-8, 8, -5, 5],
            }}
            transition={{
              duration: 15 + (index % 5),
              delay: index * 1.2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="balloon-string" />
          </motion.div>
        ))}
      </div>

      {/* =========================================
          HEADER
      ========================================= */}

      <header className="cake-topbar">

        <motion.button
          className="cake-back-btn"
          onClick={() => navigate("/reasons")}
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.94 }}
        >
          <ArrowLeft size={15} />
          BACK
        </motion.button>

        <div className="cake-top-title">
          <Sparkles size={13} />
          A LITTLE BIRTHDAY MAGIC
          <Sparkles size={13} />
        </div>

      </header>

      {/* =========================================
          MAIN
      ========================================= */}

      <section className="cake-main">

        <motion.div
          className="cake-label"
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
          ✦ YOUR SPECIAL MOMENT ✦
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
        >
          Make A
          <span>Wish</span>
        </motion.h1>

        <motion.p
          className="cake-description"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.5,
            duration: 1,
          }}
        >
          There's a little magic waiting for you.
          <br />
          Close your eyes and make your birthday wish.
        </motion.p>

        {/* =========================================
            CAKE AREA
        ========================================= */}

        <motion.div
          className="cake-scene"
          initial={{
            opacity: 0,
            scale: 0.8,
            y: 50,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            delay: 0.7,
            duration: 1.2,
            ease: "easeOut",
          }}
        >

          {/* SPARKLES */}

          <motion.div
            className="cake-star star-1"
            animate={{
              scale: [0.7, 1.2, 0.7],
              opacity: [0.3, 1, 0.3],
              rotate: [0, 90, 180],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          >
            ✦
          </motion.div>

          <motion.div
            className="cake-star star-2"
            animate={{
              scale: [1, 0.6, 1],
              opacity: [1, 0.3, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            ✧
          </motion.div>

          <motion.div
            className="cake-star star-3"
            animate={{
              scale: [0.6, 1.1, 0.6],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
            }}
          >
            ✦
          </motion.div>

          {/* =====================================
              CANDLES
          ===================================== */}

          <div className="new-candles">

            {[1, 2, 3, 4, 5].map((item) => (
              <div
                className="new-candle"
                key={item}
              >

                <div className="candle-flame-wrap">

                  <AnimatePresence>
                    {candlesOn && (
                      <motion.div
                        className="new-flame"
                        initial={{
                          opacity: 0,
                          scale: 0,
                        }}
                        animate={{
                          opacity: [0.75, 1, 0.8, 1],
                          scale: [0.9, 1.12, 0.95, 1.08],
                          y: [0, -3, 0, -2],
                        }}
                        exit={{
                          opacity: 0,
                          scale: 0,
                          y: -20,
                        }}
                        transition={{
                          duration: 0.65,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    )}
                  </AnimatePresence>

                </div>

                <div className="new-candle-body">
                  <div className="candle-stripe" />
                  <div className="candle-stripe stripe-two" />
                </div>

              </div>
            ))}

          </div>

          {/* =====================================
              CAKE
          ===================================== */}

          <div className="luxury-cake">

            {/* TOP */}

            <div className="cake-top-layer">

              <div className="cake-top-surface">

                <div className="cake-center-decoration">
                  <Heart size={20} fill="currentColor" />
                </div>

                <span className="berry berry-one" />
                <span className="berry berry-two" />
                <span className="berry berry-three" />
                <span className="berry berry-four" />

              </div>

              <div className="cream-drips">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

            </div>

            {/* MIDDLE */}

            <div className="cake-middle-layer">

              <div className="cake-middle-line" />

              <div className="cake-flowers">
                <span>✿</span>
                <span>✿</span>
                <span>✿</span>
              </div>

            </div>

            {/* BOTTOM */}

            <div className="cake-bottom-layer">

              <div className="bottom-cream">

                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />

              </div>

              <div className="cake-name">
                HAPPY BIRTHDAY
              </div>

            </div>

          </div>

          {/* =====================================
              CAKE PLATE
          ===================================== */}

          <div className="luxury-plate">

            <div className="plate-shine" />

          </div>

        </motion.div>

        {/* =========================================
            WISH BUTTON
        ========================================= */}

        <AnimatePresence mode="wait">

          {!wishMade && candlesOn && (
            <motion.button
              className="wish-btn"
              onClick={handleWish}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
              }}
              transition={{
                delay: 1.4,
              }}
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 0 40px rgba(232, 135, 170, 0.3)",
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              <Heart size={16} />

              MAKE A WISH

              <Sparkles size={16} />
            </motion.button>
          )}

        </AnimatePresence>

        {/* =========================================
            AFTER WISH
        ========================================= */}

        <AnimatePresence>

          {wishMade && (
            <motion.div
              className="wish-message"
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
              }}
            >

              <div className="wish-success">
                <Sparkles size={15} />
                WISH MADE
                <Sparkles size={15} />
              </div>

              <p>
                I hope your wish finds its way to you...
              </p>

              <h2>
                Because you deserve
                <span>all the happiness in the world.</span>
              </h2>

              <Heart
                className="message-heart"
                size={23}
                fill="currentColor"
              />

            </motion.div>
          )}

        </AnimatePresence>

        {/* =========================================
            NEXT
        ========================================= */}

        {wishMade && (
          <motion.button
            className="cake-next-btn"
            onClick={() => navigate("/ending")}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.8,
            }}
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
          >
            FINAL SURPRISE
            <ArrowRight size={16} />
          </motion.button>
        )}

      </section>

      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="cake-bottom-text">

        <span />

        <Heart size={10} fill="currentColor" />

        MADE WITH LOVE

        <Heart size={10} fill="currentColor" />

        <span />

      </footer>

    </main>
  );
}

export default Cake;