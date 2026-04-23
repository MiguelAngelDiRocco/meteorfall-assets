/* global React, PixelSprite, SpriteDefs */

const { useState, useEffect, useRef, useMemo } = React;

// =================== BASIC ATOMS ===================

function ItemSlot({ sprite, rar = "common", count, hotkey, size = 56, cd, empty, label }) {
  return (
    <div className="slot" data-rar={rar} style={{ "--slot-size": size + "px" }} title={label}>
      {hotkey && <span className="hotkey">{hotkey}</span>}
      {!empty && sprite && (
        <div className="sprite-wrap">
          <PixelSprite grid={sprite.grid} palette={sprite.palette} size={size - 12} />
        </div>
      )}
      {count != null && count > 1 && <span className="stack-count">{count}</span>}
      {cd && <span className="cooldown">{cd}</span>}
    </div>
  );
}

function Orb({ kind = "hp", value = 100, max = 100, size = 86 }) {
  const ratio = Math.max(0, Math.min(1, value / max));
  const colors = {
    hp: { a: "#ff6a55", b: "#a01d15", c: "#4a0a05", glow: "rgba(255,80,60,0.45)" },
    mp: { a: "#5fa0ff", b: "#1a54b8", c: "#0a1a4a", glow: "rgba(70,130,255,0.45)" },
    xp: { a: "#ffe37a", b: "#c99a37", c: "#4a3510", glow: "rgba(245,200,80,0.5)" },
    stam: { a: "#a8e05a", b: "#4a8a1f", c: "#1a3a0a", glow: "rgba(140,210,70,0.4)" },
  }[kind];
  const fillId = `orb-fill-${kind}-${Math.round(Math.random()*99999)}`;

  return (
    <div style={{
      width: size, height: size, position: "relative",
      filter: `drop-shadow(0 0 10px ${colors.glow})`
    }}>
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <defs>
          <radialGradient id={fillId} cx="40%" cy="35%">
            <stop offset="0%" stopColor={colors.a} />
            <stop offset="55%" stopColor={colors.b} />
            <stop offset="100%" stopColor={colors.c} />
          </radialGradient>
          <clipPath id={`clip-${kind}`}><circle cx="50" cy="50" r="44" /></clipPath>
        </defs>
        {/* Outer gold ring */}
        <circle cx="50" cy="50" r="48" fill="#0a0604" />
        <circle cx="50" cy="50" r="47" fill="none" stroke="#c99a37" strokeWidth="2" />
        <circle cx="50" cy="50" r="44" fill="none" stroke="#6e5018" strokeWidth="1" />
        {/* liquid */}
        <g clipPath={`url(#clip-${kind})`}>
          <rect x="0" y={100 - 100*ratio} width="100" height={100*ratio} fill={`url(#${fillId})`} />
          {/* wave */}
          <path
            d={`M0 ${100-100*ratio} Q 25 ${100-100*ratio - 3} 50 ${100-100*ratio} T 100 ${100-100*ratio} V 100 H 0 Z`}
            fill={colors.a} opacity="0.35"
          />
          {/* bubbles */}
          <circle cx="35" cy={70 - 100*ratio*0.1} r="2" fill={colors.a} opacity="0.7"/>
          <circle cx="62" cy={80 - 100*ratio*0.2} r="1.4" fill="#fff" opacity="0.5"/>
        </g>
        {/* Specular highlight */}
        <ellipse cx="38" cy="34" rx="16" ry="8" fill="#fff" opacity="0.18" />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "grid", placeItems: "center",
        fontFamily: "var(--ff-mono)", fontWeight: 700, color: "#fff",
        textShadow: "1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000",
        fontSize: size * 0.15, pointerEvents: "none"
      }}>
        {value}/{max}
      </div>
    </div>
  );
}

// Bar (for HP/MP/XP textual variants)
function StatBar({ kind = "hp", value, max, width = 160, height = 14, label }) {
  const colors = {
    hp: "linear-gradient(180deg,#ff6a55,#a01d15)",
    mp: "linear-gradient(180deg,#5fa0ff,#1a54b8)",
    xp: "linear-gradient(180deg,#ffe37a,#c99a37)",
    stam: "linear-gradient(180deg,#a8e05a,#4a8a1f)",
  };
  const pct = Math.max(0, Math.min(1, value/max)) * 100;
  return (
    <div style={{
      position: "relative", width, height,
      background: "#0a0604",
      border: "1px solid var(--gold-700)",
      boxShadow: "0 0 0 1px #000, inset 0 0 6px rgba(0,0,0,0.8)",
    }}>
      <div style={{
        width: pct + "%", height: "100%",
        background: colors[kind],
        transition: "width .3s",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)"
      }} />
      {label && <div style={{
        position: "absolute", inset: 0, display: "grid", placeItems: "center",
        fontFamily: "var(--ff-mono)", fontSize: 10, fontWeight: 700, color: "#fff",
        textShadow: "1px 1px 0 #000"
      }}>{label}</div>}
    </div>
  );
}

// =================== ORNAMENTS ===================

// Gold scrollwork corner (original design — abstract flourish, not branded)
function CornerOrnament({ flip = "", size = 28 }) {
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} style={{ transform: flip }}>
      <g fill="none" stroke="#c99a37" strokeWidth="1.2" strokeLinecap="round">
        <path d="M2 2 L2 10 Q 2 14 6 14 L 10 14 Q 14 14 14 10 L 14 6" />
        <path d="M2 2 L10 2 Q 14 2 14 6" />
        <circle cx="14" cy="14" r="1.4" fill="#f5d98b" stroke="none" />
        <path d="M4 4 L8 4" stroke="#f5d98b" />
        <path d="M4 4 L4 8" stroke="#f5d98b" />
      </g>
    </svg>
  );
}

function Panel({ title, children, style, width, pad = 14, cornerIcons = true, footer }) {
  return (
    <div className="ornate-frame" style={{ width, padding: 0, ...style }}>
      {title && (
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 14px",
          borderBottom: "1px solid var(--gold-700)",
          background: "linear-gradient(180deg, rgba(201,154,55,0.18), transparent)",
          position: "relative"
        }}>
          {cornerIcons && <CornerOrnament size={18} />}
          <div className="display small-caps" style={{
            color: "var(--gold-300)", fontSize: 14, letterSpacing: "0.18em",
            flex: 1, textAlign: "center"
          }}>{title}</div>
          {cornerIcons && <CornerOrnament size={18} flip="scaleX(-1)" />}
        </div>
      )}
      <div style={{ padding: pad }}>{children}</div>
      {footer && (
        <div style={{
          padding: "8px 14px",
          borderTop: "1px solid var(--gold-700)",
          background: "rgba(0,0,0,0.3)",
        }}>{footer}</div>
      )}
    </div>
  );
}

// =================== CLASS CRESTS (original abstract emblems) ===================

function ClassCrest({ cls = "warrior", size = 80 }) {
  const common = { width: size, height: size, viewBox: "0 0 80 80" };
  if (cls === "warrior") return (
    <svg {...common}><defs><radialGradient id="wcg"><stop offset="0" stopColor="#2a0b06"/><stop offset="1" stopColor="#0a0302"/></radialGradient></defs>
      <circle cx="40" cy="40" r="38" fill="url(#wcg)" stroke="#c14b3b" strokeWidth="2"/>
      <path d="M40 18 L44 34 L60 38 L44 42 L40 62 L36 42 L20 38 L36 34 Z" fill="#c14b3b" stroke="#ff7a5e" strokeWidth="1"/>
      <circle cx="40" cy="38" r="3" fill="#ffdc7a"/>
    </svg>
  );
  if (cls === "mage") return (
    <svg {...common}><defs><radialGradient id="mcg"><stop offset="0" stopColor="#0b1a40"/><stop offset="1" stopColor="#030612"/></radialGradient></defs>
      <circle cx="40" cy="40" r="38" fill="url(#mcg)" stroke="#6a8dff" strokeWidth="2"/>
      <g stroke="#6a8dff" strokeWidth="1.5" fill="none">
        <circle cx="40" cy="40" r="20"/>
        <path d="M40 20 L47 40 L40 60 L33 40 Z" fill="#6a8dff" fillOpacity="0.3"/>
      </g>
      <circle cx="40" cy="40" r="4" fill="#cfd9ff"/>
      <circle cx="40" cy="40" r="2" fill="#fff"/>
    </svg>
  );
  if (cls === "archer") return (
    <svg {...common}><defs><radialGradient id="acg"><stop offset="0" stopColor="#0b2410"/><stop offset="1" stopColor="#020a05"/></radialGradient></defs>
      <circle cx="40" cy="40" r="38" fill="url(#acg)" stroke="#5fc07a" strokeWidth="2"/>
      <path d="M22 40 Q 40 14 58 40" stroke="#5fc07a" strokeWidth="2" fill="none"/>
      <path d="M22 40 L58 40" stroke="#8a6d49" strokeWidth="1.5"/>
      <path d="M28 40 L50 28 M50 28 L46 30 M50 28 L48 32" stroke="#f5d98b" strokeWidth="1.2" fill="none"/>
    </svg>
  );
  if (cls === "cleric") return (
    <svg {...common}><defs><radialGradient id="ccg"><stop offset="0" stopColor="#2a1f0a"/><stop offset="1" stopColor="#0a0803"/></radialGradient></defs>
      <circle cx="40" cy="40" r="38" fill="url(#ccg)" stroke="#f5d98b" strokeWidth="2"/>
      <g stroke="#f5d98b" strokeWidth="1.5" fill="none">
        <circle cx="40" cy="34" r="10"/>
        <path d="M40 44 L40 62 M32 50 L48 50"/>
      </g>
      <circle cx="40" cy="34" r="3" fill="#fff"/>
    </svg>
  );
  return null;
}

// Rarity pill
function RarityTag({ rar = "common" }) {
  const label = { common: "COMÚN", uncommon: "POCO COMÚN", rare: "RARO", epic: "ÉPICO", legendary: "LEGENDARIO", mythic: "MÍTICO" }[rar];
  return (
    <span style={{
      display: "inline-block", padding: "2px 8px",
      fontFamily: "var(--ff-mono)", fontSize: 10, fontWeight: 700,
      letterSpacing: "0.1em",
      color: `var(--rar-${rar})`,
      border: `1px solid var(--rar-${rar})`,
      background: "rgba(0,0,0,0.4)",
      textShadow: `0 0 8px var(--rar-${rar}-glow)`,
    }}>{label}</span>
  );
}

// =================== EXPORT ===================
Object.assign(window, {
  ItemSlot, Orb, StatBar, CornerOrnament, Panel, ClassCrest, RarityTag,
});
