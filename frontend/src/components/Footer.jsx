import React, { useEffect, useRef } from "react";

function Footer() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);
    const dots = Array.from({ length: 55 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > W) d.vx *= -1;
        if (d.y < 0 || d.y > H) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(33,150,243,0.3)";
        ctx.fill();
      });
      dots.forEach((a, i) => {
        dots.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(33,150,243,${0.07 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const ro = new ResizeObserver(() => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Syllabus", href: "#" },
    { label: "Chapters", href: "#" },
    { label: "MCQ Bank", href: "#" },
    { label: "Contact", href: "#" },
  ];

  const socials = [
    {
      label: "Facebook",
      href: "https://www.facebook.com/Archo96dh",
      icon: (
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      ),
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/asa-ad-mohammad-akib-411a45387/",
      icon: (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </>
      ),
    },
    {
      label: "GitHub",
      href: "https://github.com/Akib6162",
      icon: (
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      ),
    },
  ];

  return (
    <footer
      style={{
        fontFamily: "'Outfit', 'Hind Siliguri', sans-serif",
        position: "relative",
        background: "linear-gradient(180deg, #080f1e 0%, #0d1a30 100%)",
        color: "#9DB4CF",
        overflow: "hidden",
        borderTop: "1px solid rgba(33,150,243,0.18)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Hind+Siliguri:wght@400;500;600;700&display=swap');

        .footer-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .footer-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(245,124,0,0.35) 40%, rgba(245,124,0,0.35) 60%, transparent 100%);
        }

        .footer-nav-link {
          color: #9DB4CF;
          text-decoration: none;
          font-size: 0.8125rem;
          font-weight: 400;
          letter-spacing: 0.03em;
          transition: color 0.3s cubic-bezier(0.4,0,0.2,1);
          position: relative;
        }
        .footer-nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: linear-gradient(135deg, #F57C00, #FF9800);
          transition: width 0.25s cubic-bezier(0.4,0,0.2,1);
        }
        .footer-nav-link:hover {
          color: #F0F4FF;
        }
        .footer-nav-link:hover::after {
          width: 100%;
        }

        .footer-social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid rgba(33,150,243,0.2);
          background: rgba(33,150,243,0.07);
          color: #42A5F5;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        .footer-social-btn:hover {
          border-color: rgba(245,124,0,0.5);
          background: rgba(245,124,0,0.1);
          color: #FF9800;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(245,124,0,0.2);
        }

        @keyframes footer-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.7); }
        }

        .footer-wordmark {
          font-family: 'Outfit', sans-serif;
          font-size: 1.25rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          color: #F0F4FF;
          line-height: 1;
        }
        .footer-wordmark span {
          background: linear-gradient(135deg, #F57C00 0%, #FF9800 60%, #FFB74D 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-bottom-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          padding: 14px 0 0;
        }

        .footer-credit {
          font-size: 0.75rem;
          color: #5B7A9A;
          font-family: 'Outfit', sans-serif;
        }
        .footer-credit strong {
          color: #FF9800;
          font-weight: 600;
        }

        .footer-legal {
          display: flex;
          gap: 16px;
        }
        .footer-legal a {
          font-size: 0.75rem;
          color: #5B7A9A;
          text-decoration: none;
          font-family: 'Outfit', sans-serif;
          transition: color 0.15s cubic-bezier(0.4,0,0.2,1);
        }
        .footer-legal a:hover {
          color: #42A5F5;
        }

        .footer-col-label {
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #2d4a6e;
          font-weight: 700;
          margin-bottom: 14px;
          font-family: 'Outfit', sans-serif;
        }

        .footer-glow-orb {
          position: absolute;
          top: -60px;
          left: 50%;
          transform: translateX(-50%);
          width: 400px;
          height: 120px;
          background: radial-gradient(ellipse at center, rgba(245,124,0,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .footer-glow-top {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(245,124,0,0.4), transparent);
          pointer-events: none;
        }
      `}</style>

      <canvas ref={canvasRef} className="footer-canvas" />
      <div className="footer-glow-top" />
      <div className="footer-glow-orb" />

      <div
        style={{
          position: "relative",
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "44px 28px 28px",
        }}
      >
        {/* Main row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "36px",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          {/* Brand col */}
          <div style={{ minWidth: "200px", maxWidth: "260px" }}>
            <div className="footer-wordmark" style={{ marginTop: "12px" }}>
              Smart<span>Prep</span>
            </div>
            <p
              style={{
                marginTop: "10px",
                fontSize: "0.8125rem",
                lineHeight: 1.65,
                color: "#5B7A9A",
                fontFamily: "'Hind Siliguri', sans-serif",
              }}
            >
              The fastest way to ace your HSC ICT exam — structured, focused,
              and built for Bangladeshi students.
            </p>
          </div>

          {/* Nav col */}
          <div>
            <p className="footer-col-label">Navigate</p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} className="footer-nav-link">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect col */}
          <div>
            <p className="footer-col-label">Connect</p>
            <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="footer-social-btn"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
            <p
              style={{
                fontSize: "0.8rem",
                color: "#5B7A9A",
                lineHeight: 1.6,
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Questions or feedback?
              <br />
              <a
                href="mailto:hello@smartprep.dev"
                style={{
                  color: "#F57C00",
                  textDecoration: "none",
                  fontSize: "0.8rem",
                }}
              >
                hello@smartprep.dev
              </a>
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" style={{ marginTop: "36px" }} />

        {/* Bottom bar */}
        <div className="footer-bottom-bar">
          <p className="footer-credit">
            Designed & developed by{" "}
            <strong>Asa-ad Mohammad Akib</strong>
          </p>
          <div className="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <span
              style={{
                fontSize: "0.75rem",
                color: "#2d4a6e",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              © {new Date().getFullYear()} SmartPrep
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
