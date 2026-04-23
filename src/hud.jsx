/* global React, PixelSprite, SpriteDefs, ItemSlot, Orb, StatBar, CornerOrnament, Panel, ClassCrest, RarityTag */

const S = window.SpriteDefs;

// =========================================================
// GAME HUD (mobile-style, matches reference orientation)
// =========================================================
function GameHUD({ biome = "forest", density = "normal", cls = "cleric" }) {
  const clsName = { warrior: "Guerrero", mage: "Mago", archer: "Arquero", cleric: "Clérigo" }[cls];
  const scale = density === "compact" ? 0.85 : density === "roomy" ? 1.12 : 1;

  return (
    <div className="game-viewport" data-biome={biome} style={{
      "--ui-scale": scale,
      position: "relative", width: "100%", height: "100%",
      overflow: "hidden",
      background: "var(--biome-bg)",
    }}>
      <BiomeBackground biome={biome}/>

      {/* =============== TOP BAR =============== */}
      {/* Top-left: circular class avatar + Lv */}
      <div style={{
        position: "absolute", top: 12, left: 14,
        display: "flex", alignItems: "center", gap: 10,
        transform: `scale(${scale})`, transformOrigin: "top left",
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: "50%",
          background: "radial-gradient(circle, #2a1a0a, #0a0604)",
          border: "2px solid var(--gold-500)",
          boxShadow: "0 0 10px rgba(245,217,139,0.25), inset 0 0 10px rgba(0,0,0,0.6)",
          display: "grid", placeItems: "center",
        }}>
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: "radial-gradient(circle, #f5d98b, #c99a37)", boxShadow: "0 0 8px #f5d98b" }}/>
        </div>
        <div>
          <div style={{ fontFamily: "var(--ff-body)", fontSize: 14, color: "var(--parch-100)", fontWeight: 600, textShadow: "1px 1px 0 #000" }}>
            {clsName} <span style={{ color: "var(--gold-300)", fontSize: 11, fontFamily: "var(--ff-mono)" }}>Lv 56</span>
          </div>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "#5fc07a", marginTop: 2, textShadow: "1px 1px 0 #000" }}>
            [+86 press C]
          </div>
        </div>
      </div>

      {/* Top-center: currency chips + Frenesí bar */}
      <div style={{
        position: "absolute", top: 12, left: "50%",
        transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <Chip icon="coin" value="41,170"/>
        <Chip icon="dot" color="#5fc06a" value="1"/>
        <Chip icon="star" value="0/3"/>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "5px 14px 5px 10px", marginLeft: 6,
          background: "linear-gradient(180deg, rgba(40,25,10,0.85), rgba(20,12,6,0.9))",
          border: "1px solid var(--gold-500)",
          boxShadow: "0 0 10px rgba(201,154,55,0.2)",
          minWidth: 260,
        }}>
          <span style={{ color: "#f5d98b", fontSize: 13, textShadow: "0 0 6px #f5d98b88" }}>★</span>
          <span style={{
            fontFamily: "var(--ff-body)", fontSize: 12, color: "var(--gold-300)",
            fontWeight: 700, flex: 1,
          }}>Frenesí de Jefes</span>
          <span style={{
            fontFamily: "var(--ff-mono)", fontSize: 12, color: "var(--parch-100)",
            fontWeight: 700, letterSpacing: "0.05em",
          }}>12:50</span>
        </div>
      </div>

      {/* Top-right: minimap with zone label */}
      <div style={{
        position: "absolute", top: 12, right: 14,
        transform: `scale(${scale})`, transformOrigin: "top right",
      }}>
        <Minimap biome={biome}/>
      </div>

      {/* =============== BOTTOM BAR =============== */}
      {/* Bottom-left: HP orb + small coin row */}
      <div style={{
        position: "absolute", bottom: 14, left: 14,
        display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-start",
        transform: `scale(${scale})`, transformOrigin: "bottom left",
      }}>
        <Orb kind="hp" value={2318} max={2318} size={88}/>
      </div>
      <div style={{
        position: "absolute", bottom: 14, left: 110,
        display: "flex", gap: 4, alignItems: "center",
        transform: `scale(${scale})`, transformOrigin: "bottom left",
      }}>
        <MiniCoin color="#f5d98b"/>
        <MiniCoin color="#c99a37"/>
        <MiniCoin color="#6e4520"/>
        <MiniCoin emerald/>
        <MiniCoin compass/>
      </div>

      {/* Bottom-center: long horizontal hotbar (matches real game) */}
      <div style={{
        position: "absolute", bottom: 14, left: "50%",
        transform: `translateX(-50%) scale(${scale})`, transformOrigin: "bottom center",
        display: "flex", gap: 4,
      }}>
        {[
          { hk: "1",     sprite: S.SKILL_FIRE,    rar: "legendary", count: 14, colorBorder: "#f5d98b" },
          { hk: "2",     sprite: S.SKILL_ICE,     rar: "rare",      count: 22, colorBorder: "#c99a37" },
          { hk: "X",     sprite: S.SKILL_HEAL,    rar: "uncommon",  count: 28, colorBorder: "#5fc07a" },
          { hk: "SHIFT", sprite: S.GEM_RUBY,      rar: "epic",      count: 40, colorBorder: "#f5d98b" },
          { hk: "T",     sprite: S.SKILL_STEALTH, rar: "epic",      count: 14, colorBorder: "#b166ff" },
          { hk: "Z",     sprite: S.SKILL_SLASH,   rar: "rare",      count: 16, colorBorder: "#79d0ff" },
          { hk: "3",     sprite: S.SKILL_ARROW,   rar: "legendary", count: 28, colorBorder: "#b166ff" },
          { hk: "TAB",   sprite: S.POTION_HP,     rar: "uncommon",  count: 14, colorBorder: "#ff7a39" },
          { hk: "4",     sprite: S.SWORD_COMMON,  rar: "rare",      count: 26, colorBorder: "#c14b3b" },
          { hk: "F",     sprite: S.POTION_HP,     rar: "uncommon",  count: 173, colorBorder: "#c14b3b" },
          { hk: "G",     sprite: S.POTION_MP,     rar: "uncommon",  count: 177, colorBorder: "#5b77c9" },
          { hk: "5",     sprite: S.SKILL_STEALTH, rar: "common",    count: null, colorBorder: "#6e5018", mount: true },
        ].map((s, i) => (
          <HotSlot key={i} {...s}/>
        ))}
      </div>

      {/* Bottom-right: MP orb */}
      <div style={{
        position: "absolute", bottom: 14, right: 14,
        transform: `scale(${scale})`, transformOrigin: "bottom right",
      }}>
        <Orb kind="mp" value={1565} max={1565} size={88}/>
      </div>
    </div>
  );
}

// Hotbar slot with small hotkey label ABOVE (matches real game screenshot)
function HotSlot({ sprite, rar, count, hk, colorBorder, mount }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
      <div style={{
        fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--parch-200)",
        fontWeight: 700, letterSpacing: "0.1em",
        textShadow: "1px 1px 0 #000",
        minHeight: 12,
      }}>{hk}</div>
      <div style={{
        width: 46, height: 46,
        background: "rgba(10,6,4,0.85)",
        border: `2px solid ${colorBorder}`,
        boxShadow: `inset 0 0 8px rgba(0,0,0,0.6), 0 0 6px ${colorBorder}44`,
        position: "relative",
        display: "grid", placeItems: "center",
      }}>
        <ItemSlot sprite={sprite} rar={rar} size={36}/>
        {count !== null && count !== undefined && (
          <div style={{
            position: "absolute", bottom: 1, right: 2,
            fontFamily: "var(--ff-mono)", fontSize: 11, fontWeight: 700,
            color: "#fff", textShadow: "1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000",
          }}>{count}</div>
        )}
        {mount && (
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }}>
            <svg viewBox="0 0 20 20" width="24" height="24"><path d="M4 14 Q 6 8 10 8 Q 14 8 16 14 L 14 14 L 13 16 L 7 16 L 6 14 Z M 8 10 L 8 6 L 12 6 L 12 10" fill="#c99a37" stroke="#0a0604" strokeWidth="0.5"/></svg>
          </div>
        )}
      </div>
    </div>
  );
}

// Mini coin row (3D spheres, smaller)
function MiniCoin({ color, emerald, compass }) {
  if (compass) return (
    <div style={{
      width: 18, height: 18, borderRadius: "50%",
      background: "radial-gradient(circle at 35% 30%, #2a3a2a, #0a1a08)",
      border: "1px solid #5fc07a",
      display: "grid", placeItems: "center",
    }}>
      <svg viewBox="0 0 12 12" width="10" height="10"><path d="M6 2 L6 10 M2 6 L10 6" stroke="#5fc07a" strokeWidth="1"/></svg>
    </div>
  );
  if (emerald) return (
    <div style={{
      width: 18, height: 18, borderRadius: "50%",
      background: "radial-gradient(circle at 35% 30%, #7fdc7a, #2a6022 80%)",
      border: "1px solid #3a8a2a",
      boxShadow: "inset 0 -2px 3px rgba(0,0,0,0.4)",
    }}/>
  );
  return (
    <div style={{
      width: 18, height: 18, borderRadius: "50%",
      background: `radial-gradient(circle at 35% 30%, ${color}, #3a2810 80%)`,
      border: "1px solid #0a0604",
      boxShadow: "inset 0 -2px 3px rgba(0,0,0,0.4)",
    }}/>
  );
}

// Biome tiled background: grassland with simple pixel tiles
function BiomeBackground({ biome }) {
  const bg = {
    forest:     { base: "#3a6a2e", base2: "#2a5020", path: "#8a6d49", pathEdge: "#5a4230", tree: "#1f3a16" },
    dungeon:    { base: "#191322", base2: "#0e0b1a", path: "#3a2e4a", pathEdge: "#221a30", tree: "#443058" },
    desert:     { base: "#c99a55", base2: "#a07a3a", path: "#e8c280", pathEdge: "#8a6432", tree: "#6a4a1f" },
    snow:       { base: "#c2d2e2", base2: "#8aa0b8", path: "#6a8aa8", pathEdge: "#3a5270", tree: "#2a4060" },
    abyss:      { base: "#0a1a20", base2: "#040a10", path: "#1a3a45", pathEdge: "#0a2028", tree: "#205060" },
    // New biomes matching real game screenshots
    catacombs:  { base: "#2a1d3d", base2: "#1a1028", path: "#4a3264", pathEdge: "#241535", tree: "#3a2050" },  // purple tiles w/ glyphs
    orcvalley:  { base: "#3a4a1e", base2: "#2a3414", path: "#8a6d49", pathEdge: "#5a4230", tree: "#152008" },  // dark green/swamp
    cave:       { base: "#2a1a10", base2: "#1a0e08", path: "#3a2414", pathEdge: "#1a1008", tree: "#4a2818" },  // brown dungeon w/ webs
    spider:     { base: "#1d3a1a", base2: "#102010", path: "#2a4a24", pathEdge: "#152815", tree: "#2a4018" },  // neon-green spider zone
  }[biome] || { base: "#3a6a2e", base2: "#2a5020", path: "#8a6d49", pathEdge: "#5a4230", tree: "#1f3a16" };

  // generate a few "buildings" + trees procedurally (deterministic)
  const tileSize = 32;
  return (
    <div style={{
      position: "absolute", inset: 0, overflow: "hidden",
      background: `
        repeating-linear-gradient(0deg,  ${bg.base} 0 ${tileSize}px, ${bg.base2} ${tileSize}px ${tileSize*2}px),
        repeating-linear-gradient(90deg, rgba(0,0,0,0.05) 0 ${tileSize}px, transparent ${tileSize}px ${tileSize*2}px),
        ${bg.base}
      `,
      backgroundBlendMode: "multiply, normal, normal",
      imageRendering: "pixelated",
    }}>
      {/* stone road */}
      <div style={{
        position: "absolute", top: "38%", left: 0, right: 0, height: 80,
        background: `
          repeating-linear-gradient(90deg, ${bg.path} 0 20px, ${bg.pathEdge} 20px 22px, ${bg.path} 22px 40px)
        `,
        borderTop: `3px solid ${bg.pathEdge}`,
        borderBottom: `3px solid ${bg.pathEdge}`,
        imageRendering: "pixelated",
      }}/>
      {/* buildings row */}
      <div style={{
        position: "absolute", top: "18%", left: "20%", right: "18%", height: 110,
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24,
      }}>
        {[0,1,2,3].map(i => <PixelHouse key={i} biome={biome}/>)}
      </div>
      {/* vignette + biome tint */}
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)`,
        pointerEvents: "none",
      }}/>
    </div>
  );
}

function PixelHouse({ biome }) {
  const color = biome === "dungeon"   ? { roof:"#4a2858", wall:"#3a2a4a", door:"#1a0a24" }
              : biome === "snow"      ? { roof:"#3a5270", wall:"#7a8aa0", door:"#1a2030" }
              : biome === "desert"    ? { roof:"#8a5230", wall:"#c29a60", door:"#3a2010" }
              : biome === "abyss"     ? { roof:"#2a5060", wall:"#102028", door:"#000" }
              : biome === "catacombs" ? { roof:"#5a3878", wall:"#3a2a4a", door:"#1a0a24" }
              : biome === "orcvalley" ? { roof:"#6a3a1a", wall:"#3a2818", door:"#1a0a06" }
              : biome === "cave"      ? { roof:"#4a2818", wall:"#2a1a10", door:"#000" }
              : biome === "spider"    ? { roof:"#3a5820", wall:"#2a3a18", door:"#0a1a08" }
              :                         { roof:"#9a2a2a", wall:"#6a4a2a", door:"#2a1a0a" };
  return (
    <svg viewBox="0 0 80 100" width="100%" height="100%" style={{imageRendering:"pixelated"}}>
      <rect x="10" y="35" width="60" height="60" fill={color.wall}/>
      <rect x="10" y="35" width="60" height="4" fill="#000" opacity="0.3"/>
      <polygon points="0,40 40,5 80,40 70,40 40,14 10,40" fill={color.roof}/>
      <rect x="0" y="40" width="80" height="4" fill="#000" opacity="0.4"/>
      <rect x="32" y="64" width="16" height="31" fill={color.door}/>
      <rect x="32" y="64" width="16" height="2" fill="#000" opacity="0.4"/>
      <circle cx="44" cy="80" r="1.5" fill="#f5d98b"/>
    </svg>
  );
}

function Chip({ icon, value, color }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 6,
      padding: "3px 10px 3px 6px",
      background: "rgba(0,0,0,0.55)",
      border: "1px solid var(--gold-700)",
      borderRadius: 20,
      color: "var(--parch-100)",
      fontFamily: "var(--ff-mono)", fontSize: 12, fontWeight: 700,
    }}>
      {icon === "coin" && <span style={{width:14,height:14,borderRadius:"50%",background:"#f5d98b",border:"1.5px solid #c99a37",display:"inline-block"}}/>}
      {icon === "dot" && <span style={{width:12,height:12,borderRadius:"50%",background:color,border:"1px solid rgba(0,0,0,0.6)",display:"inline-block"}}/>}
      {icon === "star" && <span style={{color:"#f5d98b"}}>★</span>}
      {value}
    </div>
  );
}

function CircleButton({ letter, icon, label, color="rgba(0,0,0,0.55)" }) {
  return (
    <div title={label} style={{
      width: 46, height: 46, borderRadius: "50%",
      background: color,
      border: "2px solid var(--gold-500)",
      display: "grid", placeItems: "center",
      color: "var(--gold-300)",
      fontFamily: "var(--ff-display)", fontSize: 20, fontWeight: 700,
      boxShadow: "0 2px 6px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,220,150,0.1)",
      cursor: "pointer",
    }}>
      {icon || letter}
    </div>
  );
}

function MailIcon() {
  return <svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 6 L21 6 L21 18 L3 18 Z M3 6 L12 13 L21 6" stroke="#f5d98b" strokeWidth="1.8" fill="none"/></svg>;
}

function Minimap({ biome }) {
  const accent = {forest:"#7fb36b",dungeon:"#b166ff",desert:"#f5b13a",snow:"#9dc9ff",abyss:"#44d1a5",catacombs:"#b166ff",orcvalley:"#8ac04a",cave:"#e08a3a",spider:"#5fc07a"}[biome] || "#7fb36b";
  return (
    <div style={{
      width: 108, height: 108, borderRadius: "50%",
      background: "#0a0604",
      border: "3px solid var(--gold-500)",
      boxShadow: "0 0 0 1px #000, inset 0 0 20px rgba(0,0,0,0.8), 0 0 14px rgba(245,217,139,0.2)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 4, borderRadius: "50%",
        background: `
          radial-gradient(circle at 60% 40%, ${accent}40, transparent 40%),
          repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 6px, transparent 6px 12px),
          repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 6px, transparent 6px 12px),
          #1a1408
        `,
      }}/>
      {/* player dot */}
      <div style={{
        position:"absolute", left:"50%", top:"50%", width:6, height:6,
        background:"#fff", borderRadius:"50%",
        transform:"translate(-50%,-50%)",
        boxShadow: `0 0 6px ${accent}`,
      }}/>
      {/* pings */}
      <div style={{position:"absolute",left:"70%",top:"38%",width:4,height:4,background:"#ff6a55",borderRadius:"50%"}}/>
      <div style={{position:"absolute",left:"30%",top:"60%",width:4,height:4,background:"#f5d98b",borderRadius:"50%"}}/>
      <div style={{position:"absolute",left:"60%",top:"70%",width:4,height:4,background:"#5fc06a",borderRadius:"50%"}}/>
    </div>
  );
}

function Joystick() {
  return (
    <div style={{
      width: 100, height: 100, borderRadius: "50%",
      background: "rgba(0,0,0,0.45)",
      border: "2px solid var(--gold-600)",
      boxShadow: "inset 0 0 20px rgba(0,0,0,0.7)",
      position: "relative",
    }}>
      <div style={{
        position: "absolute", left: "50%", top: "50%",
        width: 40, height: 40, borderRadius: "50%",
        background: "radial-gradient(circle at 35% 30%, #3a2e1a, #0a0604 70%)",
        border: "2px solid var(--gold-400)",
        transform: "translate(-50%,-50%)",
      }}/>
    </div>
  );
}

function CoinBadge({ color = "#f5d98b", icon }) {
  return (
    <div style={{
      width: 26, height: 26, borderRadius: "50%",
      background: icon ? "rgba(0,0,0,0.55)" : `radial-gradient(circle at 35% 30%, ${color}, ${color}aa 70%, #000)`,
      border: "2px solid var(--gold-700)",
      display:"grid", placeItems:"center",
      color: "#0a0604", fontWeight:"bold", fontSize: 12,
    }}>{icon}</div>
  );
}

function XPBadge() {
  return (
    <div style={{
      width: 26, height: 26, borderRadius: 4,
      background: "rgba(0,0,0,0.55)",
      border: "1px solid var(--gold-600)",
      display: "grid", placeItems: "center",
      color: "#f5d98b", fontFamily: "var(--ff-mono)", fontWeight:700, fontSize:10,
    }}>XP</div>
  );
}

function QuestTicker() {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      padding: "6px 14px",
      background: "rgba(10,6,4,0.8)",
      border: "1px solid var(--gold-700)",
      borderRadius: 4,
      fontFamily: "var(--ff-mono)", fontSize: 12,
      color: "var(--parch-200)",
    }}>
      <span style={{color:"var(--gold-400)"}}>❂</span>
      <span><b style={{color:"var(--gold-300)"}}>Misión activa:</b> Derrota al Jefe Bandido</span>
      <span style={{color:"var(--rar-uncommon)"}}>2/3</span>
    </div>
  );
}

Object.assign(window, { GameHUD });
