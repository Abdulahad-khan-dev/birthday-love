import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
  Star,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "../styles/Reasons.css";

function Reasons() {
  const navigate = useNavigate();

  const reasons = [
    {
      number: "01",
      title: "Your Smile",
      text: "Because your smile has this beautiful way of making even my worst days feel a little lighter.",
      icon: "♡",
    },
    {
      number: "02",
      title: "Your Kind Heart",
      text: "The kindness you carry inside you is one of the things that makes you so incredibly special.",
      icon: "✦",
    },
    {
      number: "03",
      title: "The Way You Care",
      text: "You notice the little things, remember the smallest details, and somehow make people feel important.",
      icon: "♡",
    },
    {
      number: "04",
      title: "Your Beautiful Soul",
      text: "There is something about your heart and your soul that makes being around you feel like home.",
      icon: "✦",
    },
    {
      number: "05",
      title: "You Make Me Smile",
      text: "Sometimes I don't even need a reason. Just thinking about you is enough to put a smile on my face.",
      icon: "♡",
    },
    {
      number: "06",
      title: "You're Simply You",
      text: "And maybe that's the biggest reason of all. I don't need you to be anyone else. I love you for being you.",
      icon: "✦",
    },
  ];

  return (
    <main className="reasons-page">

      {/* =================================================
          BACKGROUND GLOWS
      ================================================= */}

      <div className="reasons-glow reasons-glow-one" />
      <div className="reasons-glow reasons-glow-two" />
      <div className="reasons-glow reasons-glow-three" />


      {/* =================================================
          FLOATING HEARTS
      ================================================= */}

      <div className="reasons-floating">

        {Array.from({ length: 16 }).map((_, index) => (
          <motion.span
            key={index}
            className={`reasons-heart reasons-heart-${index + 1}`}
            animate={{
              y: [0, -15, 0],
              opacity: [0.15, 0.65, 0.15],
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 4 + (index % 3),
              delay: index * 0.25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ♥
          </motion.span>
        ))}

      </div>


      {/* =================================================
          HEADER
      ================================================= */}

      <header className="reasons-header">

        <motion.button
          className="reasons-back"
          onClick={() => navigate("/letter")}
          whileHover={{
            x: -4,
          }}
          whileTap={{
            scale: 0.94,
          }}
        >
          <ArrowLeft size={16} />
          BACK TO LETTER
        </motion.button>


        <div className="reasons-header-label">

          <Sparkles size={13} />

          REASONS FROM MY HEART

          <Sparkles size={13} />

        </div>

      </header>


      {/* =================================================
          HERO
      ================================================= */}

      <section className="reasons-hero">

        <motion.p
          className="reasons-eyebrow"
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
          ✦ THERE ARE SO MANY ✦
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
          Reasons
          <span>Why I Love You</span>
        </motion.h1>


        <motion.div
          className="reasons-center-heart"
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
            size={18}
            fill="currentColor"
          />
        </motion.div>


        <motion.p
          className="reasons-subtitle"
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
          I could probably write a thousand reasons...
          <br />
          but here are just a few of my favorites.
        </motion.p>

      </section>


      {/* =================================================
          REASONS GRID
      ================================================= */}

      <section className="reasons-grid">

        {reasons.map((reason, index) => (
          <motion.article
            key={reason.number}
            className={`reason-card reason-card-${index + 1}`}
            initial={{
              opacity: 0,
              y: 60,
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
              duration: 0.7,
              delay: (index % 3) * 0.12,
              ease: "easeOut",
            }}
            whileHover={{
              y: -8,
            }}
          >

            {/* Number */}

            <div className="reason-number">
              {reason.number}
            </div>


            {/* Icon */}

            <motion.div
              className="reason-icon"
              whileHover={{
                rotate: 10,
                scale: 1.1,
              }}
            >
              {reason.icon}
            </motion.div>


            {/* Content */}

            <div className="reason-content">

              <h2>
                {reason.title}
              </h2>

              <div className="reason-line" />

              <p>
                {reason.text}
              </p>

            </div>


            {/* Bottom Heart */}

            <Heart
              className="reason-card-heart"
              size={16}
              fill="currentColor"
            />

          </motion.article>
        ))}

      </section>


      {/* =================================================
          CENTER MESSAGE
      ================================================= */}

      <motion.section
        className="reasons-message"
        initial={{
          opacity: 0,
          scale: 0.94,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 1,
        }}
      >

        <div className="message-stars">
          <Star size={13} />
          <Star size={9} />
          <Star size={13} />
        </div>


        <p>
          And if you asked me for just one reason...
        </p>

        <h2>
          It would simply be
          <span>
            You.
          </span>
        </h2>


        <div className="message-heart">

          <Heart
            size={21}
            fill="currentColor"
          />

        </div>

      </motion.section>


      {/* =================================================
          NEXT BUTTON
      ================================================= */}

      <motion.div
        className="reasons-next"
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          delay: 0.3,
          duration: 0.8,
        }}
      >

        <button
          onClick={() => navigate("/cake")}
        >

          <Sparkles size={15} />

          ONE LAST SURPRISE

          <ArrowRight size={15} />

        </button>

      </motion.div>


      {/* =================================================
          FOOTER
      ================================================= */}

      <div className="reasons-footer">

        <span />

        <Heart
          size={11}
          fill="currentColor"
        />

        <p>
          WITH ALL MY LOVE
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

export default Reasons;