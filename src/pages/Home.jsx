import { motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import Balloons from "../components/Balloons";
import MusicPlayer from "../components/MusicPlayer";

import { useNavigate } from "react-router-dom";

import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  const balloons = Array.from({ length: 14 });

  const stars = Array.from({ length: 35 });

  return (
    <main className="birthday-home">

      {/* =================================================
          BALLOONS
      ================================================= */}
<Balloons />
<MusicPlayer />
      <div className="balloons">

        {balloons.map((_, index) => (
          <motion.div
            key={index}
            className={`balloon balloon-${(index % 6) + 1}`}
            initial={{
              y: "110vh",
              opacity: 0,
            }}
            animate={{
              y: "-120vh",
              opacity: [0, 1, 1, 0],
              rotate: [-8, 8, -5, 5],
            }}
            transition={{
              duration: 12 + (index % 5),
              delay: index * 0.8,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <span className="balloon-string" />
          </motion.div>
        ))}

      </div>


      {/* =================================================
          BACKGROUND GLOW
      ================================================= */}

      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <div className="glow glow-three" />


      {/* =================================================
          STARS
      ================================================= */}

      <div className="stars">

        {stars.map((_, index) => (
          <span
            key={index}
            className="star"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 61) % 100}%`,
              animationDelay: `${(index % 5) * 0.6}s`,
            }}
          />
        ))}

      </div>


      {/* =================================================
          TOP LABEL
      ================================================= */}

      <motion.div
        className="top-label"
        initial={{
          opacity: 0,
          y: -15,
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

        <span>
          A SPECIAL DAY FOR SOMEONE SPECIAL
        </span>

        <Sparkles size={14} />

      </motion.div>


      {/* =================================================
          HERO
      ================================================= */}

      <section className="hero">


        {/* LEFT TEXT */}

        <motion.div
          className="hero-text"
          initial={{
            opacity: 0,
            x: -40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
          }}
        >

          <p className="eyebrow">
            ✦ TODAY IS YOUR SPECIAL DAY ✦
          </p>


          <h1>
            Happy
            <span>Birthday</span>
          </h1>


          <div className="love-line">

            <Heart
              size={17}
              fill="currentColor"
            />

            <span>
              My Beautiful Girl
            </span>

            <Heart
              size={17}
              fill="currentColor"
            />

          </div>


          <p className="description">
            Today isn't just another day.
            It's the day someone incredibly
            special came into this world.
          </p>

        </motion.div>


        {/* =================================================
            COUPLE IMAGE
        ================================================= */}

        <motion.div
          className="couple-container"
          initial={{
            opacity: 0,
            scale: 0.8,
            y: 30,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
            delay: 0.4,
          }}
        >

          <div className="image-glow" />

          <div className="image-frame">

            <img
              src="/images/couple.jpg"
              alt="Birthday couple"
            />

          </div>


          {/* Floating Hearts */}

          <motion.div
            className="floating-heart heart-1"
            animate={{
              y: [0, -12, 0],
              rotate: [-5, 5, -5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ♥
          </motion.div>


          <motion.div
            className="floating-heart heart-2"
            animate={{
              y: [0, -10, 0],
              rotate: [5, -5, 5],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            ♥
          </motion.div>

        </motion.div>


        {/* =================================================
            RIGHT MESSAGE
        ================================================= */}

        <motion.div
          className="hero-message"
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.6,
          }}
        >

          <span className="quote-mark">
            “
          </span>

          Every beautiful story
          deserves a beautiful
          beginning...

          <span className="quote-bottom">
            ”
          </span>

        </motion.div>

      </section>


      {/* =================================================
          BEGIN BUTTON
      ================================================= */}

      <motion.button
        className="begin-button"
        onClick={() => navigate("/memories")}
        whileHover={{
          scale: 1.06,
        }}
        whileTap={{
          scale: 0.95,
        }}
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.8,
          duration: 0.8,
        }}
      >

        <Sparkles size={16} />

        BEGIN THE SURPRISE

        <ArrowDown size={15} />

      </motion.button>


      {/* =================================================
          BOTTOM DECORATION
      ================================================= */}

      <div className="bottom-decoration">

        <span />

        <p>
          SCROLL TO BEGIN THE MAGIC
        </p>

        <span />

      </div>

    </main>
  );
}

export default Home;