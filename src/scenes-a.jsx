/* global React, PixelSprite, SpriteDefs, ItemSlot, Orb, StatBar, CornerOrnament, Panel, ClassCrest, RarityTag */

const S2 = window.SpriteDefs;
const { useState: useS2 } = React;

// =========================================================
// INVENTORY + EQUIPMENT PANEL
// =========================================================
function InventoryScreen({ cls = "cleric" }) {
  const equipped = {
    helm:    { sprite: S2.HELM,   rar: "epic",      name: "Yelmo del Monte Celestial" },
    chest:   { sprite: S2.CHEST,  rar: "legendary", name: "Coraza del Dragón de Jade" },
    weapon:  { sprite: S2.SWORD_RARE, rar: "legendary", name: "Filo del Viento del Norte" },
    shield:  { sprite: S2.SHIELD, rar: "rare",      name: "Escudo del Guardián" },
    boots:   { sprite: S2.BOOTS,  rar: "uncommon",  name: "Botas del Caminante" },
  };
  const bag = [
    { s: S2.POTION_HP, r: "uncommon", n: 14 },
    { s: S2.POTION_MP, r: "uncommon", n: 12 },
    { s: S2.POTION_STAM, r: "common", n: 8 },
    { s: S2.SCROLL, r: "rare" },
    { s: S2.COIN, r: "common", n: 998 },
    { s: S2.GEM_RUBY, r: "epic", n: 3 },
    { s: S2.META_STONE, r: "mythic" },
    null, null,
    { s: S2.DAGGER, r: "rare" },
    { s: S2.AXE, r: "uncommon" },
    { s: S2.BOW, r: "uncommon" },
    null, null, null, null, null, null, null,
    { s: S2.SPEAR, r: "common" },
    { s: S2.HELM, r: "common" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20, padding: 24 }}>
      {/* Character / Equipment */}
      <Panel title="EQUIPAMIENTO" width="100%">
        <div style={{
          position: "relative", aspectRatio: "3/4",
          background: "radial-gradient(ellipse at center, rgba(201,154,55,0.08), transparent 70%), linear-gradient(180deg,#14100a, #0a0604)",
          border: "1px solid var(--ink-600)",
          borderRadius: 3,
          display: "grid", placeItems: "center",
          padding: 12,
        }}>
          {/* equipment slots around portrait */}
          <div style={{ position:"absolute", top: 12, left: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <SlotLabeled label="Yelmo" item={equipped.helm}/>
            <SlotLabeled label="Torso" item={equipped.chest}/>
            <SlotLabeled label="Manos" empty/>
            <SlotLabeled label="Botas" item={equipped.boots}/>
          </div>
          <div style={{ position:"absolute", top: 12, right: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <SlotLabeled label="Arma" item={equipped.weapon}/>
            <SlotLabeled label="Escudo" item={equipped.shield}/>
            <SlotLabeled label="Anillo" empty/>
            <SlotLabeled label="Amuleto" empty/>
          </div>
          {/* silhouette portrait */}
          <div style={{
            width: 130, height: 180, alignSelf: "center",
            background: "linear-gradient(180deg, rgba(255,255,255,0.04), transparent)",
            borderRadius: 4,
            display: "grid", placeItems: "center",
          }}>
            <ClassCrest cls={cls} size={120}/>
          </div>
          <div style={{
            position: "absolute", bottom: 10, left: 0, right: 0,
            textAlign: "center", fontFamily: "var(--ff-display)",
            fontSize: 13, letterSpacing: "0.15em", color: "var(--gold-300)",
          }}>
            <div>ZHAO WEN · NV 56</div>
            <div style={{ fontFamily:"var(--ff-mono)", fontSize: 10, color: "var(--parch-300)", marginTop: 4 }}>
              Poder: 42,180 · Alineamiento: Celestial
            </div>
          </div>
        </div>
        {/* stat block */}
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, fontFamily: "var(--ff-mono)", fontSize: 11 }}>
          {[
            ["Ataque", "1,248", "var(--cls-warrior)"],
            ["Defensa", "894"],
            ["Mág.", "412", "var(--cls-mage)"],
            ["Res. mág.", "368"],
            ["Crítico", "24%", "var(--rar-legendary)"],
            ["Evasión", "12%"],
            ["Velocidad", "108"],
            ["Suerte", "+8"],
          ].map(([k,v,c]) => (
            <div key={k} style={{
              display: "flex", justifyContent: "space-between",
              padding: "4px 8px",
              background: "rgba(0,0,0,0.35)",
              borderLeft: `2px solid ${c || "var(--gold-600)"}`,
            }}>
              <span style={{color: "var(--parch-300)"}}>{k}</span>
              <b style={{ color: c || "var(--parch-100)"}}>{v}</b>
            </div>
          ))}
        </div>
      </Panel>

      {/* Bag grid */}
      <Panel
        title="MOCHILA"
        width="100%"
        footer={<div style={{display:"flex", justifyContent:"space-between", fontFamily:"var(--ff-mono)", fontSize: 11, color:"var(--parch-300)"}}>
          <span>32 / 64 ranuras</span>
          <span>Oro: <b style={{color:"var(--gold-300)"}}>39,639</b></span>
        </div>}
      >
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gap: 6,
        }}>
          {Array.from({ length: 48 }).map((_, i) => {
            const b = bag[i];
            return b
              ? <ItemSlot key={i} sprite={b.s} rar={b.r} count={b.n} size={52}/>
              : <ItemSlot key={i} empty size={52}/>;
          })}
        </div>

        {/* Tabs */}
        <div style={{ marginTop: 14, display: "flex", gap: 4 }}>
          {["TODO", "ARMAS", "ARMADURA", "POCIONES", "MATERIALES", "MISIÓN"].map((t, i) => (
            <div key={t} style={{
              padding: "6px 12px",
              fontFamily: "var(--ff-mono)", fontSize: 10,
              letterSpacing: "0.12em",
              color: i === 0 ? "var(--gold-300)" : "var(--parch-300)",
              background: i === 0 ? "rgba(201,154,55,0.15)" : "rgba(0,0,0,0.4)",
              border: "1px solid " + (i === 0 ? "var(--gold-500)" : "var(--ink-600)"),
              cursor: "pointer",
            }}>{t}</div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function SlotLabeled({ label, item, empty }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <ItemSlot sprite={item?.sprite} rar={item?.rar || "common"} empty={empty} size={44}/>
      <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--parch-300)" }}>{label}</div>
    </div>
  );
}

// =========================================================
// ITEM TOOLTIP (hover on item in inventory)
// =========================================================
function ItemTooltip({ item }) {
  return (
    <div className="ornate-frame" style={{ width: 260, padding: 12, fontFamily: "var(--ff-mono)", fontSize: 11 }}>
      <div className="display" style={{
        fontSize: 15, letterSpacing: "0.08em",
        color: `var(--rar-${item.rar})`,
        textShadow: `0 0 8px var(--rar-${item.rar}-glow)`,
        marginBottom: 2,
      }}>{item.name}</div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "var(--parch-300)"}}>
        <span>{item.type}</span>
        <RarityTag rar={item.rar}/>
      </div>
      <hr style={{ borderColor: "var(--ink-600)", margin: "10px 0" }}/>
      <div style={{display:"grid", gap: 3}}>
        {item.stats.map(([k,v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between"}}>
            <span style={{color: "var(--parch-300)"}}>{k}</span>
            <b style={{ color: v.startsWith("+") ? "var(--rar-uncommon)" : "var(--parch-100)"}}>{v}</b>
          </div>
        ))}
      </div>
      {item.socket && (
        <div style={{ display: "flex", gap: 4, marginTop: 10 }}>
          {item.socket.map((s, i) => (
            <div key={i} style={{
              width: 16, height: 16,
              border: "1px solid var(--gold-600)",
              background: s ? `var(--rar-${s})` : "rgba(0,0,0,0.6)",
              boxShadow: s ? `0 0 8px var(--rar-${s}-glow)` : "inset 0 0 4px rgba(0,0,0,0.8)",
              transform: "rotate(45deg)",
            }}/>
          ))}
        </div>
      )}
      {item.flavor && (
        <div style={{
          marginTop: 10, padding: 8,
          background: "rgba(0,0,0,0.35)",
          borderLeft: "2px solid var(--gold-600)",
          color: "var(--parch-300)", fontStyle: "italic", fontSize: 10,
        }}>{item.flavor}</div>
      )}
    </div>
  );
}

// =========================================================
// LOGIN / CHARACTER SELECT
// =========================================================
function LoginScreen() {
  const [selected, setSelected] = useS2(0);
  const chars = [
    { name: "Zhao Wen", cls: "cleric", lv: 56, realm: "Templo de Jade" },
    { name: "Lin Mei", cls: "mage", lv: 48, realm: "Pico Nublado" },
    { name: "Tao Bai", cls: "warrior", lv: 62, realm: "Fortaleza Carmesí" },
    { name: "Shen Ji", cls: "archer", lv: 41, realm: "Bosque del Eco" },
  ];
  return (
    <div style={{
      position: "relative", width: "100%", minHeight: "100%",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "space-between",
      padding: "28px 20px",
      boxSizing: "border-box",
      gap: 20,
      background: `
        radial-gradient(ellipse at 50% 30%, #2a1f12 0%, #0a0604 60%),
        #000
      `,
      overflow: "auto",
    }}>
      {/* distant pixel mountains */}
      <svg viewBox="0 0 400 200" preserveAspectRatio="none" style={{
        position:"absolute", top: 0, left: 0, right: 0, width:"100%", height:"55%",
        imageRendering:"pixelated", opacity: 0.45, pointerEvents: "none",
      }}>
        <polygon points="0,200 0,120 40,80 80,110 140,60 200,100 260,50 320,90 360,70 400,110 400,200" fill="#1a140a"/>
        <polygon points="0,200 0,160 60,130 120,150 180,120 240,140 300,110 360,130 400,150 400,200" fill="#0f0a05"/>
      </svg>

      {/* Title */}
      <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
        <div style={{
          fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: "0.5em",
          color: "var(--gold-500)", textTransform: "uppercase", marginBottom: 4,
        }}>— Silk Chronicles —</div>
        <div className="display" style={{
          fontSize: 38, color: "var(--gold-300)",
          textShadow: "2px 3px 0 #000, 0 0 20px rgba(201,154,55,0.4)",
          letterSpacing: "0.08em", lineHeight: 1.1,
        }}>LEGENDS OF THE SILK</div>
        <div style={{
          fontFamily: "var(--ff-display)", fontSize: 20,
          color: "var(--parch-300)", letterSpacing: "0.4em", marginTop: 2,
        }}>· CHRONICLES ·</div>
        <div style={{
          marginTop: 6,
          height: 2, width: 180, margin: "6px auto 0",
          background: "linear-gradient(90deg, transparent, var(--gold-500), transparent)",
        }}/>
      </div>

      {/* Character cards */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", position: "relative", zIndex: 2 }}>
        {chars.map((c, i) => (
          <div key={c.name} onClick={() => setSelected(i)}
            style={{
              width: 170, cursor: "pointer",
              transform: selected === i ? "translateY(-8px)" : "none",
              transition: "transform .2s",
            }}>
            <div className="ornate-frame" style={{
              padding: 14,
              boxShadow: selected === i
                ? "0 0 0 2px var(--gold-400), 0 0 30px rgba(201,154,55,0.4), 0 20px 60px rgba(0,0,0,0.6)"
                : undefined,
            }}>
              <div style={{
                aspectRatio: "1", display: "grid", placeItems: "center",
                background: "radial-gradient(ellipse, rgba(201,154,55,0.1), transparent 60%), #0a0604",
                borderBottom: "1px solid var(--gold-700)",
                marginBottom: 10,
              }}>
                <ClassCrest cls={c.cls} size={130}/>
              </div>
              <div className="display" style={{ fontSize: 18, color: "var(--gold-300)", textAlign: "center" }}>{c.name}</div>
              <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--parch-300)", textAlign: "center", marginTop: 2 }}>
                Nv {c.lv} · {{warrior:"Guerrero",mage:"Mago",archer:"Arquero",cleric:"Clérigo"}[c.cls]}
              </div>
              <div style={{ fontFamily: "var(--ff-mono)", fontSize: 9, color: "var(--ink-300)", textAlign: "center", marginTop: 4 }}>
                {c.realm}
              </div>
            </div>
          </div>
        ))}
        <div style={{ width: 170, display: "grid", placeItems: "center" }}>
          <div className="ornate-frame" style={{
            width: "100%", padding: 14, opacity: 0.6, cursor: "pointer",
            display: "grid", placeItems: "center", aspectRatio: "4/5",
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 44, color: "var(--gold-500)" }}>+</div>
              <div className="display small-caps" style={{ color: "var(--gold-400)", fontSize: 12 }}>Nuevo héroe</div>
            </div>
          </div>
        </div>
      </div>

      {/* Play button */}
      <div style={{ display: "grid", placeItems: "center", position: "relative", zIndex: 2 }}>
        <button style={{
          fontFamily: "var(--ff-display)", fontSize: 16, letterSpacing: "0.3em",
          padding: "12px 48px",
          background: "linear-gradient(180deg, #3a2a14, #16100a)",
          color: "var(--gold-300)",
          border: "1px solid var(--gold-500)",
          boxShadow: "0 0 0 1px #000, 0 0 24px rgba(201,154,55,0.35), inset 0 1px 0 rgba(245,217,139,0.15)",
          cursor: "pointer",
        }}>ENTRAR AL MUNDO</button>
        <div style={{ marginTop: 8, fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--ink-300)", letterSpacing: "0.2em"}}>
          SERVIDOR · SEDA DORADA · EN LÍNEA
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { InventoryScreen, LoginScreen, ItemTooltip });
