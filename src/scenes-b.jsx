/* global React, PixelSprite, SpriteDefs, ItemSlot, Orb, StatBar, CornerOrnament, Panel, ClassCrest, RarityTag */

const S3 = window.SpriteDefs;

// =========================================================
// SHOP
// =========================================================
function ShopScreen() {
  const items = [
    { s: S3.POTION_HP, r: "common",    n: "Poción de Vida Menor",   p: 120,  d: "Restaura 500 PV al instante." },
    { s: S3.POTION_MP, r: "common",    n: "Poción de Maná Menor",   p: 150,  d: "Restaura 500 PM al instante." },
    { s: S3.SCROLL,    r: "uncommon",  n: "Pergamino de Regreso",   p: 480,  d: "Teletransporta al pueblo más cercano." },
    { s: S3.SWORD_RARE,r: "rare",      n: "Filo del Viento del Norte", p: 24800, d: "Espada forjada en la fragua de los Nueve Picos." },
    { s: S3.AXE,       r: "uncommon",  n: "Hacha del Leñador",      p: 3400, d: "+12 ATQ · dura 200 golpes." },
    { s: S3.BOW,       r: "epic",      n: "Arco del Eco Lunar",     p: 48200, d: "Ataques nocturnos infligen +20% daño." },
    { s: S3.STAFF,     r: "legendary", n: "Báculo del Abismo",      p: 128000,d: "Invoca al espectro del abismo 1/día." },
    { s: S3.HELM,      r: "rare",      n: "Yelmo del Centinela",    p: 12400, d: "+8 DEF · +3% evasión." },
    { s: S3.CHEST,     r: "epic",      n: "Coraza de Escamas de Jade", p: 42000, d: "Reflejo del 8% del daño físico." },
    { s: S3.SHIELD,    r: "rare",      n: "Escudo del Guardián",    p: 14800, d: "+15 DEF · bloqueo 12%." },
    { s: S3.GEM_RUBY,  r: "mythic",    n: "Corazón de Dragón",      p: 980000,d: "Engarce único. Convierte el arma." },
    { s: S3.META_STONE,r: "legendary", n: "Piedra Primordial",      p: 240000,d: "Destrúyela para desatar un poder ancestral." },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, padding: 24 }}>
      <Panel title="BAZAR DEL MERCADER LAN" width="100%"
        footer={<div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--ff-mono)",fontSize:11,color:"var(--parch-300)"}}>
          <span>Reputación: <b style={{color:"var(--rar-uncommon)"}}>AMISTOSO</b> · Descuento 5%</span>
          <span>Oro disponible: <b style={{color:"var(--gold-300)"}}>39,639</b></span>
        </div>}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
          {["DESTACADO", "ARMAS", "ARMADURA", "CONSUMIBLES", "GEMAS", "RARO"].map((t, i) => (
            <div key={t} style={{
              padding: "8px 14px",
              fontFamily: "var(--ff-mono)", fontSize: 11, letterSpacing: "0.12em", fontWeight: 700,
              color: i === 0 ? "var(--ink-900)" : "var(--parch-300)",
              background: i === 0
                ? "linear-gradient(180deg, var(--gold-300), var(--gold-500))"
                : "rgba(0,0,0,0.4)",
              border: "1px solid " + (i === 0 ? "var(--gold-300)" : "var(--ink-600)"),
              cursor: "pointer",
            }}>{t}</div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {items.map((it, i) => (
            <ShopCard key={i} item={it}/>
          ))}
        </div>
      </Panel>
      {/* detail pane */}
      <Panel title="DETALLES" width="100%">
        <div style={{ display: "grid", placeItems: "center", padding: "12px 0" }}>
          <div style={{
            padding: 20,
            background: "radial-gradient(ellipse, rgba(245,177,58,0.12), transparent 70%)",
            borderRadius: 12,
          }}>
            <ItemSlot sprite={items[6].s} rar={items[6].r} size={112}/>
          </div>
        </div>
        <div className="display" style={{ textAlign: "center", fontSize: 18, color: "var(--rar-legendary)", textShadow: "0 0 10px var(--rar-legendary-glow)"}}>
          {items[6].n}
        </div>
        <div style={{ textAlign: "center", marginTop: 4 }}><RarityTag rar="legendary"/></div>
        <hr style={{ borderColor: "var(--ink-600)", margin: "14px 0" }}/>
        <div style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--parch-200)"}}>
          {[
            ["Tipo", "Arma · Báculo"],
            ["Nivel", "50"],
            ["Daño mág.", "+420-520"],
            ["Int.", "+68"],
            ["Crítico mág.", "+18%"],
          ].map(([k,v]) => (
            <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:"1px dotted var(--ink-600)"}}>
              <span style={{color:"var(--parch-300)"}}>{k}</span>
              <b style={{color: v.startsWith("+") ? "var(--rar-uncommon)" : "var(--parch-100)"}}>{v}</b>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 12, padding: 10,
          background: "rgba(0,0,0,0.35)",
          borderLeft: "2px solid var(--gold-600)",
          fontFamily: "var(--ff-mono)", fontSize: 10, fontStyle: "italic", color: "var(--parch-300)",
        }}>
          {items[6].d}
        </div>
        <button style={{
          marginTop: 16, width: "100%",
          fontFamily: "var(--ff-display)", fontSize: 14, letterSpacing: "0.3em",
          padding: "12px",
          background: "linear-gradient(180deg, var(--gold-400), var(--gold-600))",
          color: "var(--ink-900)",
          border: "1px solid var(--gold-300)",
          cursor: "pointer",
          fontWeight: 700,
        }}>COMPRAR · 128,000 ◎</button>
      </Panel>
    </div>
  );
}

function ShopCard({ item }) {
  return (
    <div style={{
      padding: 10,
      background: "linear-gradient(180deg, rgba(30,22,14,0.8), rgba(10,6,4,0.9))",
      border: `1px solid var(--ink-600)`,
      borderRadius: 3,
      cursor: "pointer",
    }}>
      <div style={{ display: "grid", placeItems: "center", marginBottom: 8 }}>
        <ItemSlot sprite={item.s} rar={item.r} size={64}/>
      </div>
      <div style={{
        fontFamily: "var(--ff-display)", fontSize: 12, textAlign: "center",
        color: `var(--rar-${item.r})`, lineHeight: 1.2, minHeight: 28,
      }}>{item.n}</div>
      <div style={{
        marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center",
        fontFamily: "var(--ff-mono)", fontSize: 10,
      }}>
        <span style={{color:"var(--parch-300)"}}>◎</span>
        <b style={{color:"var(--gold-300)"}}>{item.p.toLocaleString()}</b>
      </div>
    </div>
  );
}

// =========================================================
// GUILDS / EMBLEMS
// =========================================================
function GuildScreen() {
  const emblems = [
    { name: "Dragón Carmesí", motto: "Por honor y ceniza", color: "#c14b3b", shape: "dragon" },
    { name: "Loto Blanco", motto: "La pureza persiste", color: "#f5d98b", shape: "lotus" },
    { name: "Fénix de Jade", motto: "Renacer en luz verde", color: "#5fc07a", shape: "phoenix" },
    { name: "Ojo del Abismo", motto: "Ve lo que otros temen", color: "#b166ff", shape: "eye" },
    { name: "Nueve Espadas", motto: "Una hoja, nueve vidas", color: "#6a8dff", shape: "swords" },
    { name: "Tormenta del Norte", motto: "Rugimos con el viento", color: "#9dc9ff", shape: "storm" },
  ];
  return (
    <div style={{ padding: 24, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
      {emblems.map(e => (
        <Panel key={e.name} title={e.name.toUpperCase()} width="100%">
          <div style={{ display: "grid", placeItems: "center", padding: "10px 0" }}>
            <GuildEmblem color={e.color} shape={e.shape} size={140}/>
          </div>
          <div style={{
            textAlign: "center", fontFamily: "var(--ff-display)", fontStyle: "italic",
            color: "var(--parch-200)", fontSize: 13, marginTop: 6,
          }}>« {e.motto} »</div>
          <div style={{
            marginTop: 12, display: "flex", justifyContent: "space-between",
            fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--parch-300)",
          }}>
            <span>Rango: <b style={{color: e.color}}>Élite</b></span>
            <span>{Math.floor(Math.random()*48+12)} / 50 miembros</span>
          </div>
        </Panel>
      ))}
    </div>
  );
}

function GuildEmblem({ color, shape, size = 100 }) {
  const common = { width: size, height: size, viewBox: "0 0 100 100" };
  // shield-shaped plate
  return (
    <svg {...common}>
      <defs>
        <linearGradient id={`ge-${shape}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.9"/>
          <stop offset="1" stopColor={color} stopOpacity="0.3"/>
        </linearGradient>
      </defs>
      <path d="M50 4 L90 16 L90 56 Q 90 78 50 96 Q 10 78 10 56 L 10 16 Z"
        fill="#0a0604" stroke={color} strokeWidth="2"/>
      <path d="M50 10 L85 20 L85 56 Q 85 74 50 88 Q 15 74 15 56 L 15 20 Z"
        fill={`url(#ge-${shape})`} opacity="0.25"/>
      {shape === "dragon" && (
        <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M28 50 Q 40 30 55 40 Q 70 50 72 62 Q 74 72 64 72 Q 54 72 50 64"/>
          <circle cx="34" cy="44" r="2" fill={color}/>
          <path d="M70 56 L 76 50 L 72 62" fill={color}/>
          <path d="M30 60 L 26 70 M 38 64 L 36 74 M 46 66 L 44 76"/>
        </g>
      )}
      {shape === "lotus" && (
        <g fill={color} opacity="0.9">
          {[-60,-30,0,30,60].map(a => (
            <ellipse key={a} cx="50" cy="50" rx="8" ry="24" transform={`rotate(${a} 50 50) translate(0 -12)`}/>
          ))}
          <circle cx="50" cy="50" r="5" fill="#fff"/>
        </g>
      )}
      {shape === "phoenix" && (
        <g stroke={color} strokeWidth="2" fill="none">
          <path d="M50 24 Q 30 40 36 62 Q 50 54 64 62 Q 70 40 50 24 Z" fill={color} fillOpacity="0.35"/>
          <path d="M50 30 L 50 70"/>
          <path d="M28 50 Q 40 58 50 54 Q 60 58 72 50"/>
          <circle cx="50" cy="36" r="3" fill={color}/>
        </g>
      )}
      {shape === "eye" && (
        <g>
          <path d="M22 52 Q 50 24 78 52 Q 50 80 22 52 Z" fill="none" stroke={color} strokeWidth="2"/>
          <circle cx="50" cy="52" r="12" fill={color} opacity="0.6"/>
          <circle cx="50" cy="52" r="6" fill="#0a0604"/>
          <circle cx="52" cy="50" r="2" fill="#fff"/>
        </g>
      )}
      {shape === "swords" && (
        <g stroke={color} strokeWidth="2">
          <path d="M35 22 L 65 78" />
          <path d="M65 22 L 35 78" />
          <circle cx="50" cy="50" r="4" fill={color}/>
        </g>
      )}
      {shape === "storm" && (
        <g stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M20 36 Q 40 30 52 40 Q 68 50 80 40"/>
          <path d="M24 50 Q 48 44 62 54"/>
          <path d="M50 32 L 42 60 L 54 58 L 46 78" fill={color} fillOpacity="0.6"/>
        </g>
      )}
    </svg>
  );
}

// =========================================================
// ICONS CATALOG (showcase page with ALL items/skills)
// =========================================================
function IconCatalog() {
  const rarities = ["common","uncommon","rare","epic","legendary","mythic"];
  const weapons = [
    ["SWORD_COMMON","Espada"],["SWORD_RARE","Espada élfica"],["AXE","Hacha"],
    ["DAGGER","Daga"],["SPEAR","Lanza"],["BOW","Arco"],["STAFF","Báculo"]
  ];
  const armor = [["HELM","Yelmo"],["CHEST","Coraza"],["SHIELD","Escudo"],["BOOTS","Botas"]];
  const consum = [["POTION_HP","Poc. Vida"],["POTION_MP","Poc. Maná"],["POTION_STAM","Poc. Resist."],["SCROLL","Pergamino"]];
  const special = [["COIN","Oro"],["GEM_RUBY","Gema"],["META_STONE","Piedra antigua"]];
  const skills = [
    ["SKILL_FIRE","Bola de fuego","mage"],
    ["SKILL_ICE","Nova glacial","mage"],
    ["SKILL_SLASH","Filo veloz","warrior"],
    ["SKILL_HEAL","Sanación","cleric"],
    ["SKILL_ARROW","Flecha precisa","archer"],
    ["SKILL_STEALTH","Sigilo","archer"],
  ];

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>

      {/* Rarity showcase: same sword in 6 rarities */}
      <Panel title="SISTEMA DE RAREZA · 6 TIERS" width="100%">
        <div style={{display:"flex", gap: 14, justifyContent:"space-around", flexWrap:"wrap"}}>
          {rarities.map(r => (
            <div key={r} style={{textAlign:"center"}}>
              <ItemSlot sprite={S3.SWORD_RARE} rar={r} size={80}/>
              <div style={{marginTop: 8}}><RarityTag rar={r}/></div>
            </div>
          ))}
        </div>
      </Panel>

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: 18}}>
        <Panel title="ARMAS" width="100%">
          <Grid items={weapons} colWidth={70} renderItem={([k,label], idx) => (
            <IconCard key={k} sprite={S3[k]} rar={rarities[idx % 6]} label={label}/>
          )}/>
        </Panel>
        <Panel title="ARMADURA" width="100%">
          <Grid items={armor} colWidth={70} renderItem={([k,label], idx) => (
            <IconCard key={k} sprite={S3[k]} rar={["uncommon","epic","rare","common"][idx]} label={label}/>
          )}/>
        </Panel>
        <Panel title="CONSUMIBLES" width="100%">
          <Grid items={consum} colWidth={70} renderItem={([k,label], idx) => (
            <IconCard key={k} sprite={S3[k]} rar={["common","common","uncommon","rare"][idx]} label={label}/>
          )}/>
        </Panel>
        <Panel title="ESPECIALES" width="100%">
          <Grid items={special} colWidth={70} renderItem={([k,label], idx) => (
            <IconCard key={k} sprite={S3[k]} rar={["legendary","epic","mythic"][idx]} label={label}/>
          )}/>
        </Panel>
      </div>

      <Panel title="HABILIDADES POR CLASE" width="100%">
        <div style={{display:"grid", gridTemplateColumns:"repeat(6, 1fr)", gap: 12}}>
          {skills.map(([k,label,cls]) => (
            <div key={k} style={{textAlign:"center"}}>
              <ItemSlot sprite={S3[k]} rar="epic" size={72}/>
              <div style={{marginTop: 8, fontFamily:"var(--ff-display)", fontSize: 12, color:"var(--parch-100)"}}>{label}</div>
              <div style={{marginTop: 2, fontFamily:"var(--ff-mono)", fontSize: 9, color:`var(--cls-${cls})`, letterSpacing:"0.1em"}}>
                {{warrior:"GUERRERO",mage:"MAGO",archer:"ARQUERO",cleric:"CLÉRIGO"}[cls]}
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Grid({ items, renderItem, colWidth = 80 }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${colWidth}px, 1fr))`, gap: 12 }}>
      {items.map(renderItem)}
    </div>
  );
}

function IconCard({ sprite, rar, label }) {
  return (
    <div style={{textAlign:"center"}}>
      <ItemSlot sprite={sprite} rar={rar} size={64}/>
      <div style={{marginTop: 6, fontFamily:"var(--ff-mono)", fontSize: 10, color:"var(--parch-200)"}}>{label}</div>
    </div>
  );
}

// =========================================================
// CLASS PORTRAITS (detailed)
// =========================================================
function ClassGallery() {
  const classes = [
    {
      id: "warrior", name: "Guerrero", subtitle: "Fuerza · Resistencia",
      desc: "Maestro del acero. Rompe líneas enemigas con fuerza bruta y disciplina.",
      stats: [["ATQ", 92], ["DEF", 84], ["MÁG", 18], ["VEL", 46]],
      skills: ["SKILL_SLASH"],
      weapon: "SWORD_RARE",
    },
    {
      id: "mage", name: "Mago", subtitle: "Inteligencia · Elementos",
      desc: "Invoca fuego, hielo y tormenta del éter primordial.",
      stats: [["ATQ", 22], ["DEF", 34], ["MÁG", 96], ["VEL", 58]],
      skills: ["SKILL_FIRE","SKILL_ICE"],
      weapon: "STAFF",
    },
    {
      id: "archer", name: "Arquero", subtitle: "Agilidad · Precisión",
      desc: "El viento es su mensajero. Certero a mil pasos, invisible a dos.",
      stats: [["ATQ", 78], ["DEF", 52], ["MÁG", 38], ["VEL", 94]],
      skills: ["SKILL_ARROW","SKILL_STEALTH"],
      weapon: "BOW",
    },
    {
      id: "cleric", name: "Clérigo", subtitle: "Fe · Sanación",
      desc: "Canaliza la luz del Templo Celestial. Sana, bendice y castiga.",
      stats: [["ATQ", 48], ["DEF", 62], ["MÁG", 88], ["VEL", 54]],
      skills: ["SKILL_HEAL"],
      weapon: "STAFF",
    },
  ];
  return (
    <div style={{ padding: 24, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18 }}>
      {classes.map(c => (
        <Panel key={c.id} title={c.name.toUpperCase()} width="100%">
          <div style={{display:"grid", gridTemplateColumns:"160px 1fr", gap: 16, alignItems:"center"}}>
            <div style={{
              aspectRatio: "3/4",
              background: `radial-gradient(ellipse, var(--cls-${c.id})22, transparent 70%), #0a0604`,
              border: "1px solid var(--ink-600)", display:"grid", placeItems:"center",
            }}>
              <ClassCrest cls={c.id} size={120}/>
            </div>
            <div>
              <div style={{fontFamily:"var(--ff-mono)", fontSize: 11, letterSpacing:"0.15em", color: `var(--cls-${c.id})`, marginBottom: 4}}>
                {c.subtitle.toUpperCase()}
              </div>
              <div style={{fontFamily:"var(--ff-display)", fontStyle:"italic", fontSize: 13, color:"var(--parch-200)", marginBottom: 12, lineHeight: 1.4}}>
                « {c.desc} »
              </div>
              <div style={{display:"grid", gap: 4}}>
                {c.stats.map(([k,v]) => (
                  <div key={k} style={{display:"flex", alignItems:"center", gap: 8}}>
                    <span style={{width: 28, fontFamily:"var(--ff-mono)", fontSize: 10, color:"var(--parch-300)"}}>{k}</span>
                    <div style={{flex: 1, height: 8, background: "#0a0604", border: "1px solid var(--ink-600)"}}>
                      <div style={{width: v + "%", height: "100%", background: `var(--cls-${c.id})`}}/>
                    </div>
                    <span style={{fontFamily:"var(--ff-mono)", fontSize: 10, color:"var(--parch-100)", width: 24, textAlign:"right"}}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{display:"flex", gap: 8, marginTop: 12}}>
                <ItemSlot sprite={S3[c.weapon]} rar="epic" size={44}/>
                {c.skills.map(sk => <ItemSlot key={sk} sprite={S3[sk]} rar="rare" size={44}/>)}
              </div>
            </div>
          </div>
        </Panel>
      ))}
    </div>
  );
}

// =========================================================
// FRAMES & DECORATIVE
// =========================================================
function FramesShowcase() {
  return (
    <div style={{ padding: 24, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
      <Panel title="VENTANA OFICIAL" width="100%">
        <div style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--parch-200)", lineHeight: 1.5, minHeight: 120 }}>
          Esta es una ventana estándar con marco dorado ornamentado, esquinas marcadas y fondo
          pergamino. Úsala para diálogos importantes, misiones y notificaciones del sistema.
        </div>
      </Panel>
      <div className="ornate-frame" style={{ padding: 16, position: "relative" }}>
        <div style={{
          position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)",
          background: "var(--ink-900)", padding: "0 12px",
          fontFamily: "var(--ff-display)", fontSize: 14, letterSpacing: "0.15em", color: "var(--gold-400)"
        }}>· AVISO ·</div>
        <div style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--parch-200)", minHeight: 120, textAlign: "center", paddingTop: 16 }}>
          Variante con título flotante, buena para alertas y popups cortos del sistema.
        </div>
      </div>
      <div style={{
        padding: 16,
        background: "linear-gradient(180deg, #2a1810, #0e0805)",
        border: "none", position: "relative",
        clipPath: "polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)",
        boxShadow: "0 0 0 1px var(--gold-500), 0 0 0 3px rgba(201,154,55,0.15)",
        minHeight: 160,
      }}>
        <div className="display small-caps" style={{ fontSize: 14, color: "var(--gold-300)", textAlign: "center", marginBottom: 10 }}>Marco diagonal</div>
        <div style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--parch-200)" }}>
          Variante con esquinas chaflanadas. Se siente más moderno/marcial.
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ShopScreen, GuildScreen, IconCatalog, ClassGallery, FramesShowcase });
