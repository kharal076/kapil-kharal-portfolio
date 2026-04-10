"use client";

import { useEffect, useRef } from "react";
import { Avatar } from "@/components/atoms/Avatar";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { Divider } from "@/components/atoms/Divider";
import { ContactItem } from "@/components/molecules/ContactItem";
import { SocialLink } from "@/components/molecules/SocialLink";
import { portfolioData } from "@/lib/data";
import { Mail, Phone, MapPin, Globe, Download } from "lucide-react";

export function Sidebar() {
  const { personal, social } = portfolioData;

  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const bandRef     = useRef<HTMLDivElement>(null);
  const avatarRef   = useRef<HTMLDivElement>(null);
  const contactRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouseRef    = useRef({ x: -999, y: -999 });

  /* ── 1. Constellation canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    const band   = bandRef.current;
    if (!canvas || !band) return;

    const ctx = canvas.getContext("2d")!;
    let raf: number;

    const resize = () => {
      canvas.width  = band.offsetWidth;
      canvas.height = band.offsetHeight;
    };
    resize();

    const nodes = Array.from({ length: 22 }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      vx:    (Math.random() - 0.5) * 0.38,
      vy:    (Math.random() - 0.5) * 0.38,
      r:     Math.random() * 1.4 + 0.6,
      pulse: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const all = [...nodes, mouseRef.current];

      /* connection lines */
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          const dx   = nodes[i].x - all[j].x;
          const dy   = nodes[i].y - all[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxD = j === all.length - 1 ? 90 : 70; /* mouse has longer reach */
          if (dist < maxD) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(all[j].x,   all[j].y);
            ctx.strokeStyle = `rgba(201,168,76,${(1 - dist / maxD) * 0.55})`;
            ctx.lineWidth   = 0.7;
            ctx.stroke();
          }
        }
      }

      /* node dots with pulsing halo */
      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width)  n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        n.pulse += 0.04;
        const glow = 0.5 + 0.3 * Math.sin(n.pulse);

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${glow * 0.18})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${glow})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    /* mouse tracking */
    const onMove  = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => { mouseRef.current = { x: -999, y: -999 }; };
    band.addEventListener("mousemove",  onMove);
    band.addEventListener("mouseleave", onLeave);

    const ro = new ResizeObserver(resize);
    ro.observe(band);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      band.removeEventListener("mousemove",  onMove);
      band.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  /* ── 2. Avatar spring entrance ── */
  useEffect(() => {
    const el = avatarRef.current;
    if (!el) return;
    const t = setTimeout(() => {
      el.style.animation =
        "avatarSpring 0.65s cubic-bezier(0.34,1.56,0.64,1) forwards";
    }, 120);
    return () => clearTimeout(t);
  }, []);

  /* ── 3. Staggered contact slide-in ── */
  useEffect(() => {
    contactRefs.current.forEach((el, i) => {
      if (!el) return;
      setTimeout(() => {
        el.style.animation = "contactSlideIn 0.38s ease forwards";
      }, 320 + i * 75);
    });
  }, []);

  return (
    <>
      {/* Move these keyframes into globals.css for production */}
      <style>{`
        @keyframes avatarSpring {
          0%   { opacity: 0; transform: translateY(20px) scale(0.85); }
          60%  { opacity: 1; transform: translateY(-7px) scale(1.04); }
          80%  { transform: translateY(3px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes contactSlideIn {
          from { opacity: 0; transform: translateX(-14px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes badgePulse {
          0%   { box-shadow: 0 0 0 0 rgba(201,168,76,0.55); }
          60%  { box-shadow: 0 0 0 7px rgba(201,168,76,0); }
          100% { box-shadow: 0 0 0 0 rgba(201,168,76,0); }
        }
        @keyframes dlBounce {
          0%   { transform: translateY(0); }
          30%  { transform: translateY(-4px); }
          65%  { transform: translateY(3px); }
          100% { transform: translateY(0); }
        }
      `}</style>

      <aside className="w-full lg:w-80 xl:w-88 flex-shrink-0">
        <div className="sticky top-8 bg-white border border-ink-100 rounded-3xl overflow-hidden shadow-xl shadow-ink-900/5">

          {/* ── Constellation header band ── */}
          <div
            ref={bandRef}
            className="relative h-24 overflow-hidden cursor-crosshair"
            style={{
              background:
                "linear-gradient(135deg,#080c14 0%,#0d1220 50%,#060a12 100%)",
            }}
          >
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            {/* Gold accent line at bottom edge */}
            <div
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(to right,transparent,rgba(201,168,76,0.55),transparent)",
              }}
            />
          </div>

          {/* ── Avatar — spring entrance ── */}
          <div className="relative px-4 ">
            <div className="flex flex-row">
            <div className="-mt-14 mb-4">
              
              <div
                ref={avatarRef}
                style={{ opacity: 0, display: "inline-block" }}
              >
                <Avatar
                  src={personal.avatar}
                  fallback="AR"
                  alt={personal.name}
                  size="xl"
                  className="border-4 border-white shadow-lg shadow-ink-900/10"
                />
              </div>
            </div>

            {/* ── Badge — pulse dot ── */}
            <div className="mt-4  ">
              <Badge variant="gold" className="mb-3 inline-flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]"
                  style={{ animation: "badgePulse 1.8s ease-out infinite" }}
                />
                Available for hire
              </Badge>
            </div>
            </div>

            <h1 className="font-display text-2xl font-bold text-ink-900 leading-tight">
              {personal.name}
            </h1>
            <p className="text-sm font-body text-ink-500 mt-0.5">
              {personal.title}
            </p>
            <p className="text-sm font-body italic text-ink-400 mt-3 leading-relaxed border-l-2 border-gold/50 pl-3">
              &ldquo;{personal.tagline}&rdquo;
            </p>
          </div>

          <Divider className="mt-5 mx-6" />

          {/* ── Contact items — staggered slide-in ── */}
          <div className="px-6 py-4 space-y-3">
            {[
              { icon: Mail,   label: "Email",    value: personal.email,    href: `mailto:${personal.email}` },
              { icon: Phone,  label: "Phone",    value: personal.phone,    href: `tel:${personal.phone}` },
              { icon: MapPin, label: "Location", value: personal.location },
              { icon: Globe,  label: "Website",  value: personal.website,  href: `https://${personal.website}` },
            ].map((item, i) => (
              <div
                key={item.label}
                ref={(el) => { contactRefs.current[i] = el; }}
                style={{ opacity: 0 }}
              >
                <ContactItem
                  icon={item.icon}
                  label={item.label}
                  value={item.value}
                  href={item.href}
                />
              </div>
            ))}
          </div>

          <Divider className="mx-6" />

         
{/* ── Social links ── */}
<div className="px-6 py-4">
  <p className="text-[10px] font-mono uppercase tracking-widest text-ink-400 mb-3">
    Find me on
  </p>

  <div className="flex gap-2">
    {social.map((s) => (
      <SocialLink key={s.label} {...s} />
    ))}
  </div>
</div>

          <Divider className="mx-6" />

          {/* ── Download CV — icon weight-drop bounce on hover ── */}
          <div className="p-6">
            <Button
              variant="primary"
              size="md"
              icon={Download}
              iconPosition="left"
              className="w-full justify-center"
              onMouseEnter={(e) => {
                const svg = e.currentTarget.querySelector(
                  "svg"
                ) as SVGElement | null;
                if (!svg) return;
                svg.style.animation = "none";
                void (svg as unknown as HTMLElement).offsetWidth;
                svg.style.animation = "dlBounce 0.5s ease forwards";
              }}
            >
              Download CV
            </Button>
          </div>

        </div>
      </aside>
    </>
  );
}