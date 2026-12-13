import React, { useState, useEffect } from "react";
import { Crown, Menu, X, ChevronRight, Clock, Trophy, Users, BookOpen } from "lucide-react";


const ROWS = 8;
const COLS = 8;

function BoardStrip() {
  const [glow, setGlow] = useState(() => new Set());

 
  const pieces = {
    
    "0-0": "♜", "0-1": "♞", "0-2": "♝", "0-3": "♛", "0-4": "♚", "0-5": "♝", "0-6": "♞", "0-7": "♜",
    "1-0": "♟", "1-1": "♟", "1-2": "♟", "1-3": "♟", "1-4": "♟", "1-5": "♟", "1-6": "♟", "1-7": "♟",
   
    "6-0": "♙", "6-1": "♙", "6-2": "♙", "6-3": "♙", "6-4": "♙", "6-5": "♙", "6-6": "♙", "6-7": "♙",
    "7-0": "♖", "7-1": "♘", "7-2": "♗", "7-3": "♕", "7-4": "♔", "7-5": "♗", "7-6": "♘", "7-7": "♖",
  };

  useEffect(() => {
    const centerBias = (r, c) => {
      const dr = Math.abs(r - 3.5);
      const dc = Math.abs(c - 3.5);
      return 1 / (1 + dr + dc);
    };
    const cells = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) cells.push({ r, c, w: centerBias(r, c) });

    const id = setInterval(() => {
      const next = new Set();
      const n = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) {
        const pick = cells[Math.floor(Math.random() * cells.length)];
        if (Math.random() < pick.w + 0.15) next.add(`${pick.r}-${pick.c}`);
      }
      setGlow(next);
    }, 900);
    return () => clearInterval(id);
  }, []);

  const squares = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const dark = (r + c) % 2 === 1;
      const lit = glow.has(`${r}-${c}`);
      const piece = pieces[`${r}-${c}`];
      squares.push(
        <div
          key={`${r}-${c}`}
          style={{
            background: lit
              ? "var(--gold)"
              : dark
              ? "var(--board-dark)"
              : "var(--board-light)",
            transition: "background 700ms ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
            fontWeight: "bold",
          }}
        >
          {piece}
        </div>
      );
    }
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        width: "100%",
        aspectRatio: "1 / 1",
        border: "1px solid var(--gold-dim)",
        boxShadow: "0 30px 80px -20px rgba(0,0,0,0.6)",
      }}
    >
      {squares}
    </div>
  );
}

function NavBar({ active, setActive, mobileOpen, setMobileOpen }) {
  const links = ["Home", "Play", "Openings", "Tournaments", "Club"];
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "rgba(20,15,11,0.88)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(184,147,90,0.18)",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "18px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          onClick={() => setActive("Home")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--ivory)",
          }}
        >
          <Crown size={22} strokeWidth={1.5} color="var(--gold)" />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              letterSpacing: "0.04em",
            }}
          >
            CHESS
          </span>
        </button>

        <nav
          style={{
            display: "flex",
            gap: 6,
            alignItems: "center",
          }}
          className="zw-desktop-nav"
        >
          {links.map((l) => (
            <button
              key={l}
              onClick={() => setActive(l)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px 14px",
                fontSize: 13,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontFamily: "var(--font-body)",
                color: active === l ? "var(--gold)" : "var(--stone)",
                borderBottom:
                  active === l
                    ? "1px solid var(--gold)"
                    : "1px solid transparent",
                transition: "color 200ms ease, border-color 200ms ease",
              }}
            >
              {l}
            </button>
          ))}
          <button
            style={{
              marginLeft: 10,
              background: "var(--red)",
              color: "var(--ivory)",
              border: "none",
              padding: "10px 18px",
              fontSize: 13,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
            }}
          >
            Play now
          </button>
        </nav>

        <button
          className="zw-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--ivory)",
            cursor: "pointer",
          }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{
            borderTop: "1px solid rgba(184,147,90,0.18)",
            padding: "10px 28px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
          className="zw-mobile-menu"
        >
          {links.map((l) => (
            <button
              key={l}
              onClick={() => {
                setActive(l);
                setMobileOpen(false);
              }}
              style={{
                background: "none",
                border: "none",
                textAlign: "left",
                padding: "12px 4px",
                fontSize: 15,
                fontFamily: "var(--font-body)",
                color: active === l ? "var(--gold)" : "var(--ivory)",
                borderBottom: "1px solid rgba(184,147,90,0.1)",
              }}
            >
              {l}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 780px) {
          .zw-desktop-nav { display: none !important; }
          .zw-mobile-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}

function Eyebrow({ children }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-body)",
        fontSize: 12,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "var(--gold)",
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section
      style={{
        maxWidth: 1180,
        margin: "0 auto",
        padding: "72px 28px 96px",
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        gap: 64,
        alignItems: "center",
      }}
      className="zw-hero"
    >
      <div>
        <Eyebrow>A club for the deliberate player</Eyebrow>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(40px, 5.2vw, 68px)",
            lineHeight: 1.04,
            color: "var(--ivory)",
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Every square
          <br />
          is an argument.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 17,
            lineHeight: 1.7,
            color: "var(--stone)",
            maxWidth: 460,
            marginTop: 26,
          }}
        >
          Zugzwang is a home for players who think in consequences —
          correspondence games, annotated openings, and a Tuesday-night
          club that has not missed a session since 1994.
        </p>
        <div style={{ display: "flex", gap: 14, marginTop: 36 }}>
          <button
            style={{
              background: "var(--red)",
              color: "var(--ivory)",
              border: "none",
              padding: "14px 26px",
              fontFamily: "var(--font-body)",
              fontSize: 14,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            Find a game <ChevronRight size={16} />
          </button>
          <button
            style={{
              background: "transparent",
              color: "var(--ivory)",
              border: "1px solid rgba(239,230,211,0.3)",
              padding: "14px 26px",
              fontFamily: "var(--font-body)",
              fontSize: 14,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Read the ledger
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: 40,
            marginTop: 56,
            paddingTop: 32,
            borderTop: "1px solid rgba(184,147,90,0.18)",
          }}
        >
          {[
            ["1,204", "active members"],
            ["30", "years running"],
            ["06:00–23:00", "table hours daily"],
          ].map(([num, label]) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 26,
                  color: "var(--gold)",
                }}
              >
                {num}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  color: "var(--stone)",
                  letterSpacing: "0.04em",
                  marginTop: 4,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <BoardStrip />

      <style>{`
        @media (max-width: 900px) {
          .zw-hero { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function FeatureRow() {
  const items = [
    {
      icon: Clock,
      title: "Correspondence play",
      copy: "One move a day, no clock pressure. Games that stretch across weeks and reward the patient calculator.",
    },
    {
      icon: BookOpen,
      title: "Annotated openings",
      copy: "A living library of lines, each with the club's own margin notes — where theory bent and why.",
    },
    {
      icon: Trophy,
      title: "Seasonal ladder",
      copy: "Climb by result, not by clock. Four seasons a year, promotion and relegation like a proper league.",
    },
    {
      icon: Users,
      title: "Tuesday table night",
      copy: "In-person boards, coffee, and post-mortems that run longer than the games themselves.",
    },
  ];
  return (
    <section
      style={{
        maxWidth: 1180,
        margin: "0 auto",
        padding: "0 28px 100px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1,
          background: "rgba(184,147,90,0.18)",
          border: "1px solid rgba(184,147,90,0.18)",
        }}
        className="zw-features"
      >
        {items.map(({ icon: Icon, title, copy }) => (
          <div
            key={title}
            style={{
              background: "var(--panel)",
              padding: "32px 26px",
            }}
          >
            <Icon size={20} color="var(--gold)" strokeWidth={1.5} />
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 19,
                color: "var(--ivory)",
                margin: "18px 0 10px",
              }}
            >
              {title}
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 14,
                lineHeight: 1.65,
                color: "var(--stone)",
                margin: 0,
              }}
            >
              {copy}
            </p>
          </div>
        ))}
      </div>
      <style>{`
        @media (max-width: 900px) {
          .zw-features { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .zw-features { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function GameSpotlight() {
  const moves = [
    "1. e4 c5", "2. Nf3 d6", "3. d4 cxd4", "4. Nxd4 Nf6",
    "5. Nc3 a6", "6. Be2 e5", "7. Nb3 Be7", "8. O-O O-O",
  ];
  return (
    <section
      style={{
        borderTop: "1px solid rgba(184,147,90,0.18)",
        borderBottom: "1px solid rgba(184,147,90,0.18)",
        background: "var(--panel)",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "80px 28px",
          display: "grid",
          gridTemplateColumns: "0.8fr 1.2fr",
          gap: 64,
          alignItems: "center",
        }}
        className="zw-spotlight"
      >
        <div>
          <Eyebrow>Game of the week</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 3.2vw, 40px)",
              color: "var(--ivory)",
              margin: "0 0 18px",
              lineHeight: 1.15,
            }}
          >
            The Najdorf, dismantled in eleven.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--stone)",
              maxWidth: 420,
            }}
          >
            Club member R. Iyer's table-night win against a visiting
            master, annotated move by move by the games committee.
          </p>
          <button
            style={{
              marginTop: 26,
              background: "none",
              border: "1px solid var(--gold-dim)",
              color: "var(--gold)",
              padding: "12px 22px",
              fontFamily: "var(--font-body)",
              fontSize: 13,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Replay the game
          </button>
        </div>

        <div
          style={{
            fontFamily: "'JetBrains Mono', 'Courier New', monospace",
            fontSize: 14,
            color: "var(--ivory)",
            background: "var(--board-dark)",
            border: "1px solid rgba(184,147,90,0.18)",
            padding: "28px 32px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "14px 24px",
          }}
        >
          {moves.map((m) => (
            <span key={m} style={{ color: "var(--stone)" }}>
              {m}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .zw-spotlight { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        padding: "48px 28px",
        maxWidth: 1180,
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 16,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          color: "var(--stone)",
          fontFamily: "var(--font-body)",
          fontSize: 13,
        }}
      >
        <Crown size={16} color="var(--gold-dim)" />
        Zugzwang Chess Club, est. 1994
      </div>
      <div
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 13,
          color: "var(--stone)",
          letterSpacing: "0.02em",
        }}
      >
        Every position resolves to a choice.
      </div>
    </footer>
  );
}

function PlaceholderPage({ title, blurb }) {
  return (
    <section
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "100px 28px 140px",
        textAlign: "center",
      }}
    >
      <Eyebrow>Coming to the board</Eyebrow>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(34px, 5vw, 54px)",
          color: "var(--ivory)",
          margin: "0 0 18px",
        }}
      >
        {title}
      </h1>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 16,
          color: "var(--stone)",
          lineHeight: 1.7,
          maxWidth: 520,
          margin: "0 auto",
        }}
      >
        {blurb}
      </p>
    </section>
  );
}

export default function App() {
  const [active, setActive] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const pages = {
    Play: {
      title: "Play a game",
      blurb:
        "Correspondence and live tables are being wired up. Soon you'll be able to challenge a club member directly from here.",
    },
    Openings: {
      title: "The opening ledger",
      blurb:
        "Our annotated repertoire is being transcribed from thirty years of table-night notebooks. Check back soon.",
    },
    Tournaments: {
      title: "Seasonal ladder",
      blurb:
        "Registration for the next season opens shortly. Results, pairings, and standings will live here.",
    },
    Club: {
      title: "About the club",
      blurb:
        "Founded in 1994 around a single board in a back room, Zugzwang now runs Tuesday nights year-round.",
    },
  };

  return (
    <div
      style={{
        "--ivory": "#EFE6D3",
        "--gold": "#B8935A",
        "--gold-dim": "rgba(184,147,90,0.5)",
        "--red": "#8C3B2E",
        "--stone": "#8A7F6E",
        "--board-dark": "#1B1410",
        "--board-light": "#3A2E22",
        "--panel": "#1F1712",
        "--font-display": "'Fraunces', Georgia, 'Times New Roman', serif",
        "--font-body":
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: "#15100C",
        minHeight: "100vh",
        color: "var(--ivory)",
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&display=swap"
      />
      <NavBar
        active={active}
        setActive={setActive}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {active === "Home" && (
        <>
          <Hero />
          <FeatureRow />
          <GameSpotlight />
        </>
      )}

      {active !== "Home" && pages[active] && (
        <PlaceholderPage title={pages[active].title} blurb={pages[active].blurb} />
      )}

      <Footer />
    </div>
  );
}
