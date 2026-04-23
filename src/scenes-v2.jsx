/* global React, Panel, ClassCrest, ItemSlot, SpriteDefs */

const S4 = window.SpriteDefs;
const { useState: useS4, useEffect: useE4 } = React;

// =========================================================
// DECORATIVE BACKGROUND — colored horizontal lines (from ref)
// =========================================================
function LineField({ density = 40 }) {
  // deterministic "random" lines
  const lines = useS4(() => {
    const colors = ["#c99a37", "#d7342a", "#5fc07a", "#6a8dff", "#b166ff", "#f5b13a", "#44d1a5", "#ffffff"];
    const arr = [];
    let seed = 1;
    const r = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let i = 0; i < density; i++) {
      arr.push({
        top: r() * 100,
        left: r() * 100,
        w: 20 + r() * 80,
        color: colors[Math.floor(r() * colors.length)],
        opacity: 0.3 + r() * 0.5,
      });
    }
    return arr;
  })[0];

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {lines.map((l, i) => (
        <div key={i} style={{
          position: "absolute",
          top: l.top + "%", left: l.left + "%",
          width: l.w + "px", height: 1,
          background: l.color, opacity: l.opacity,
          boxShadow: `0 0 4px ${l.color}`,
        }}/>
      ))}
    </div>
  );
}

// =========================================================
// LOGIN v2 — matches real game screenshot
// =========================================================
function LoginScreenV2() {
  const [tab, setTab] = useS4("login");
  return (
    <div style={{
      position: "relative", width: "100%", minHeight: "100%",
      background: "#0a0608",
      overflow: "auto",
      padding: "40px 20px",
      boxSizing: "border-box",
      display: "flex", flexDirection: "column", alignItems: "center",
    }}>
      <LineField density={50}/>

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", marginBottom: 24 }}>
        <div className="display" style={{
          fontSize: 44, color: "var(--gold-300)",
          textShadow: "0 0 20px rgba(245,177,58,0.7), 0 0 40px rgba(245,177,58,0.4)",
          letterSpacing: "0.08em", lineHeight: 1.05,
          fontWeight: 700,
        }}>LEGENDS OF THE<br/>SILK CHRONICLES</div>
        <div style={{
          fontFamily: "var(--ff-display)", fontStyle: "italic",
          fontSize: 13, color: "var(--parch-300)",
          letterSpacing: "0.15em", marginTop: 8,
        }}>A Tale of Silk, Steel and Sorcery</div>
      </div>

      <div style={{
        position: "relative", zIndex: 2, width: 420, maxWidth: "90%",
        border: "1px solid var(--gold-500)",
        background: "linear-gradient(180deg, rgba(40,20,10,0.85), rgba(20,10,6,0.9))",
        padding: 24,
        boxShadow: "0 0 0 1px #000, 0 0 40px rgba(201,154,55,0.15)",
      }}>
        <div style={{ display: "flex", gap: 0, marginBottom: 20, borderBottom: "1px solid rgba(201,154,55,0.3)" }}>
          {[["login","INICIAR SESIÓN"],["signup","CREAR CUENTA"]].map(([k,l]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              flex: 1, padding: "10px",
              background: "none", border: "none",
              fontFamily: "var(--ff-mono)", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em",
              color: tab === k ? "var(--gold-300)" : "var(--parch-300)",
              borderBottom: tab === k ? "2px solid var(--gold-400)" : "2px solid transparent",
              marginBottom: -1,
              cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>

        <Field label="USUARIO" placeholder="Ingresa tu usuario..."/>
        <Field label="CONTRASEÑA" placeholder="Tu contraseña secreta..." type="password"/>
        {tab === "signup" && <Field label="CONFIRMAR CONTRASEÑA" placeholder="Repite la contraseña..." type="password"/>}

        <label style={{
          display: "flex", alignItems: "center", gap: 8, marginTop: 8,
          fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--parch-300)",
          cursor: "pointer",
        }}>
          <span style={{
            width: 12, height: 12, border: "1px solid var(--gold-600)",
            background: "rgba(0,0,0,0.5)",
          }}/>
          Guardar cuenta
        </label>

        <button style={{
          width: "100%", marginTop: 20,
          padding: "14px",
          background: "linear-gradient(180deg, #6e5018, #3a2a10)",
          border: "1px solid var(--gold-400)",
          color: "var(--gold-300)",
          fontFamily: "var(--ff-mono)", fontSize: 13, fontWeight: 700, letterSpacing: "0.3em",
          cursor: "pointer",
          boxShadow: "0 0 20px rgba(201,154,55,0.15), inset 0 1px 0 rgba(245,217,139,0.2)",
        }}>ENTRAR AL REINO</button>
      </div>

      {/* Quick access */}
      <div style={{ position: "relative", zIndex: 2, width: 420, maxWidth: "90%", marginTop: 16 }}>
        <div style={{
          textAlign: "center", fontFamily: "var(--ff-mono)", fontSize: 10,
          color: "var(--ink-300)", letterSpacing: "0.25em", marginBottom: 8,
        }}>────  ACCESO RÁPIDO  ────</div>
        {[
          { letter: "A", name: "aidu", color: "#c99a37" },
          { letter: "M", name: "mozarto", color: "#c99a37" },
        ].map(a => (
          <div key={a.name} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "8px 14px", marginTop: 6,
            border: "1px solid var(--gold-700)",
            background: "rgba(0,0,0,0.4)",
            cursor: "pointer",
          }}>
            <div style={{
              width: 24, height: 24, borderRadius: "50%",
              background: `radial-gradient(circle, ${a.color}, #6e5018)`,
              border: "1px solid var(--gold-400)",
              display: "grid", placeItems: "center",
              fontFamily: "var(--ff-display)", fontWeight: 700, fontSize: 12, color: "#0a0604",
            }}>{a.letter}</div>
            <span style={{ flex: 1, fontFamily: "var(--ff-body)", color: "var(--parch-100)", fontSize: 13 }}>{a.name}</span>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--ink-300)" }}>Click para entrar</span>
            <span style={{ color: "var(--parch-300)" }}>×</span>
          </div>
        ))}
      </div>

      <div style={{
        position: "relative", zIndex: 2, marginTop: 24,
        fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--ink-300)", letterSpacing: "0.15em",
      }}>v0.1.0 · Legends of the Silk Chronicles</div>
    </div>
  );
}

function Field({ label, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{
        fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: "0.2em",
        color: "var(--gold-400)", marginBottom: 4,
      }}>{label}</div>
      <input type={type} placeholder={placeholder} style={{
        width: "100%", padding: "10px 12px", boxSizing: "border-box",
        background: "rgba(0,0,0,0.5)",
        border: "1px solid var(--gold-700)",
        color: "var(--parch-100)",
        fontFamily: "var(--ff-body)", fontSize: 13,
        outline: "none",
      }}/>
    </div>
  );
}

// =========================================================
// CHARACTER SELECT v2 — colored-top cards matching ref
// =========================================================
function CharacterSelectV2() {
  const [selected, setSelected] = useS4(3);
  const chars = [
    { name: "YATOROGOD",  cls: "mage",    lv: 30, str: 5,  dex: 7,  int: 16, color: "#6a8dff" },
    { name: "maikprueba", cls: "archer",  lv: 14, str: 8,  dex: 15, int: 6,  color: "#5fc07a" },
    { name: "WAR",        cls: "warrior", lv: 13, str: 14, dex: 8,  int: 4,  color: "#d7342a" },
    { name: "YATORO",     cls: "cleric",  lv: 56, str: 8,  dex: 6,  int: 14, color: "#f5d98b" },
  ];
  return (
    <div style={{
      position: "relative", width: "100%", minHeight: "100%",
      background: "#0a0608",
      padding: "40px 20px",
      boxSizing: "border-box",
      display: "flex", flexDirection: "column", alignItems: "center",
    }}>
      <LineField density={40}/>

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1100, display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 30 }}>
        <div>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--parch-300)", letterSpacing: "0.2em" }}>CUENTA</div>
          <div style={{ fontFamily: "var(--ff-body)", fontSize: 16, color: "var(--gold-300)" }}>mozarto</div>
        </div>
        <div className="display" style={{
          fontSize: 28, color: "var(--gold-300)",
          textShadow: "0 0 20px rgba(245,177,58,0.5)",
          letterSpacing: "0.15em",
        }}>SELECCIÓN DE PERSONAJE</div>
        <button style={{
          padding: "6px 14px",
          background: "rgba(0,0,0,0.4)",
          border: "1px solid var(--gold-700)",
          color: "var(--parch-200)",
          fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: "0.15em",
          cursor: "pointer",
        }}>CERRAR SESIÓN</button>
      </div>

      <div style={{ position: "relative", zIndex: 2, display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        {chars.map((c, i) => (
          <div key={c.name} onClick={() => setSelected(i)}
            style={{
              width: 180,
              border: "1px solid var(--gold-700)",
              background: "linear-gradient(180deg, rgba(40,20,10,0.85), rgba(15,8,6,0.95))",
              cursor: "pointer",
              transform: selected === i ? "translateY(-4px)" : "none",
              transition: "transform .2s",
              boxShadow: selected === i ? `0 0 0 1px ${c.color}, 0 0 24px ${c.color}44` : "0 4px 20px rgba(0,0,0,0.5)",
            }}>
            {/* color top bar */}
            <div style={{ height: 3, background: c.color, boxShadow: `0 0 8px ${c.color}` }}/>
            <div style={{ padding: 16 }}>
              <div style={{ display: "grid", placeItems: "center", marginBottom: 12 }}>
                <div style={{
                  width: 70, height: 70, borderRadius: "50%",
                  background: `radial-gradient(circle at 30% 30%, ${c.color}, #0a0604 80%)`,
                  border: `2px solid ${c.color}`,
                  boxShadow: `0 0 20px ${c.color}77`,
                  display: "grid", placeItems: "center",
                }}>
                  <ClassIconGlyph cls={c.cls}/>
                </div>
              </div>
              <div className="display" style={{
                textAlign: "center", fontSize: 17, fontWeight: 700,
                color: c.color, letterSpacing: "0.02em",
                textShadow: `0 0 8px ${c.color}55`,
              }}>{c.name}</div>
              <div style={{
                textAlign: "center", fontFamily: "var(--ff-body)", fontSize: 11,
                color: "var(--parch-300)", marginTop: 3,
              }}>
                {{mage:"Mago",archer:"Arquero",warrior:"Guerrero",cleric:"Clérigo"}[c.cls]} · Nv. {c.lv}
              </div>
              <div style={{
                marginTop: 14, paddingTop: 10, borderTop: "1px solid rgba(201,154,55,0.2)",
                display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4,
              }}>
                {[["STR", c.str],["DEX",c.dex],["INT",c.int]].map(([k,v]) => (
                  <div key={k} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--ff-mono)", fontSize: 9, color: "var(--ink-300)", letterSpacing: "0.1em" }}>{k}</div>
                    <div style={{ fontFamily: "var(--ff-body)", fontSize: 14, color: "var(--parch-100)", fontWeight: 700 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
                <button style={{
                  flex: 1, padding: "8px",
                  background: "linear-gradient(180deg, #6e5018, #3a2a10)",
                  border: "1px solid var(--gold-400)",
                  color: "var(--gold-300)",
                  fontFamily: "var(--ff-mono)", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em",
                  cursor: "pointer",
                }}>JUGAR</button>
                <button style={{
                  padding: "0 12px",
                  background: "rgba(0,0,0,0.5)",
                  border: "1px solid #c14b3b",
                  color: "#c14b3b",
                  fontFamily: "var(--ff-mono)", fontWeight: 700,
                  cursor: "pointer",
                }}>×</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        position: "relative", zIndex: 2, marginTop: 30,
        fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--ink-300)", letterSpacing: "0.15em",
      }}>Puedes crear hasta 4 personajes por cuenta · v0.1.0</div>
    </div>
  );
}

function ClassIconGlyph({ cls }) {
  // simple monochrome glyph matching ref (arrow, plus, sword, bow-like)
  if (cls === "mage") return <svg viewBox="0 0 20 20" width="28" height="28"><path d="M10 4 L10 16 M6 8 L10 4 L14 8" stroke="#fff" strokeWidth="2" fill="none"/></svg>;
  if (cls === "archer") return <svg viewBox="0 0 20 20" width="28" height="28"><path d="M6 10 L14 10 M10 6 L6 10 L10 14" stroke="#fff" strokeWidth="2" fill="none"/></svg>;
  if (cls === "warrior") return <svg viewBox="0 0 20 20" width="28" height="28"><path d="M10 4 L10 14 M6 8 L14 8" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round"/></svg>;
  if (cls === "cleric") return <svg viewBox="0 0 20 20" width="28" height="28"><circle cx="10" cy="10" r="5" fill="none" stroke="#c99a37" strokeWidth="2"/><circle cx="10" cy="10" r="2" fill="#c99a37"/></svg>;
  return null;
}

// =========================================================
// LOADING SCREEN v2 — narrative, ornate, cinematic
// =========================================================
function LoadingScreen() {
  const [tick, setTick] = useS4(0);
  const [progress, setProgress] = useS4(14);
  useE4(() => {
    const id = setInterval(() => setTick(t => t + 1), 80);
    return () => clearInterval(id);
  }, []);
  useE4(() => {
    const id = setInterval(() => setProgress(p => (p >= 97 ? 14 : p + 1)), 180);
    return () => clearInterval(id);
  }, []);

  const tips = [
    ["Consejo del Sabio", "Los jefes dorados aparecen durante el Frenesí de Jefes — equípate antes."],
    ["Código del Gremio", "Un héroe sin gremio es un río sin cauce. Únete a uno en la Casa del Clan."],
    ["Guía del Viajero", "Pulsa V para abrir Habilidades. Mejora una maestría por nivel."],
    ["Proverbio Antiguo", "El acero lunar cruza el viento; la gema mítica, el tiempo."],
  ];
  const tip = tips[Math.floor(tick / 50) % tips.length];

  const segs = 20;
  const filled = Math.floor(progress / (100 / segs));
  const stages = [
    [0, "Tejiendo hilos de seda..."],
    [20, "Invocando a los espíritus del bioma..."],
    [40, "Encendiendo faroles de jade..."],
    [60, "Sincronizando con el Reino de la Seda Dorada..."],
    [80, "Liberando al héroe..."],
    [95, "Bienvenido, viajero."],
  ];
  const stage = stages.filter(s => progress >= s[0]).at(-1)[1];

  return (
    <div style={{
      position: "relative", width: "100%", minHeight: "100%",
      background: "radial-gradient(ellipse at 50% 40%, #2a1f12 0%, #0a0608 55%), #000",
      padding: 40, boxSizing: "border-box", overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      <LineField density={30}/>

      {/* distant parallax silhouettes */}
      <svg viewBox="0 0 800 300" preserveAspectRatio="none" style={{
        position: "absolute", left: 0, right: 0, top: "30%", width: "100%", height: "35%",
        opacity: 0.5, pointerEvents: "none",
      }}>
        <polygon points="0,300 0,160 60,100 120,140 180,60 260,120 340,40 420,110 500,70 580,120 660,50 740,100 800,80 800,300" fill="#120a06"/>
        <polygon points="0,300 0,210 80,170 160,200 240,160 320,190 400,150 480,180 560,140 640,180 720,150 800,180 800,300" fill="#080503"/>
      </svg>

      {/* pagoda silhouettes */}
      <svg viewBox="0 0 800 300" preserveAspectRatio="none" style={{
        position: "absolute", left: 0, right: 0, bottom: "30%", width: "100%", height: "20%",
        opacity: 0.65, pointerEvents: "none",
      }}>
        <g fill="#1a0f08">
          <polygon points="120,300 120,250 110,245 130,230 140,245 130,250 130,300"/>
          <polygon points="600,300 600,240 590,235 615,210 640,235 630,240 630,300"/>
          <polygon points="680,300 680,260 700,240 720,260 720,300"/>
        </g>
      </svg>

      {/* TOP ornamental header */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", marginBottom: "auto" }}>
        <div style={{
          fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: "0.5em",
          color: "var(--gold-500)", textTransform: "uppercase",
        }}>— Silk Chronicles —</div>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
          marginTop: 8,
        }}>
          <OrnamentDivider/>
          <div className="display" style={{
            fontSize: 22, color: "var(--gold-300)", letterSpacing: "0.25em", fontWeight: 700,
            textShadow: "0 0 20px rgba(245,217,139,0.5)",
          }}>ENTRANDO AL REINO</div>
          <OrnamentDivider flip/>
        </div>
      </div>

      {/* CENTER: portal + sprite */}
      <div style={{ position: "relative", zIndex: 2, display: "grid", placeItems: "center", flex: 1, minHeight: 320 }}>
        {/* Portal with orbiting runes */}
        <div style={{ position: "relative", width: 360, height: 360 }}>
          {/* outer ring */}
          <div style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background: "conic-gradient(from " + (tick * 2) + "deg, transparent 0deg, rgba(245,217,139,0.35) 60deg, transparent 120deg, rgba(201,154,55,0.2) 180deg, transparent 240deg, rgba(245,217,139,0.3) 300deg, transparent 360deg)",
            filter: "blur(6px)",
          }}/>
          <div style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            border: "1px solid rgba(201,154,55,0.3)",
          }}/>
          {/* middle ring */}
          <div style={{
            position: "absolute", inset: 40, borderRadius: "50%",
            border: "1px dashed rgba(245,217,139,0.35)",
            transform: `rotate(${-tick * 1.5}deg)`,
          }}/>
          {/* inner rune circle */}
          <div style={{
            position: "absolute", inset: 80, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(245,217,139,0.25), rgba(201,154,55,0.05) 60%, transparent 80%)",
            boxShadow: "inset 0 0 40px rgba(245,217,139,0.3), 0 0 60px rgba(201,154,55,0.25)",
            border: "1px solid rgba(245,217,139,0.5)",
          }}/>
          {/* orbiting runes */}
          {["◈", "✦", "❂", "◇", "✧", "❖", "◈", "✦"].map((r, i) => {
            const ang = (i / 8) * Math.PI * 2 + tick * 0.02;
            const rad = 140;
            return (
              <div key={i} style={{
                position: "absolute", left: "50%", top: "50%",
                transform: `translate(calc(-50% + ${Math.cos(ang) * rad}px), calc(-50% + ${Math.sin(ang) * rad}px))`,
                color: "var(--gold-300)", fontSize: 18,
                textShadow: "0 0 12px rgba(245,217,139,0.8)",
              }}>{r}</div>
            );
          })}
          {/* character sprite (pixel-art) */}
          <div style={{
            position: "absolute", left: "50%", top: "50%",
            transform: `translate(-50%, calc(-50% + ${Math.sin(tick * 0.15) * 3}px))`,
          }}>
            <PixelHero/>
          </div>
          {/* ascending embers */}
          {[...Array(10)].map((_, i) => {
            const t = (tick + i * 30) % 120;
            return (
              <div key={i} style={{
                position: "absolute", left: `calc(50% + ${((i * 37) % 100) - 50}px)`,
                bottom: `${t * 2.5}px`,
                width: 3, height: 3, borderRadius: "50%",
                background: i % 2 ? "#f5d98b" : "#e08a3a",
                boxShadow: `0 0 6px ${i % 2 ? "#f5d98b" : "#e08a3a"}`,
                opacity: 1 - t / 120,
              }}/>
            );
          })}
        </div>
      </div>

      {/* BOTTOM: character id + progress + tip */}
      <div style={{ position: "relative", zIndex: 2, marginTop: "auto" }}>
        {/* Character name block */}
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <div className="display" style={{
            fontSize: 30, color: "var(--gold-300)", fontWeight: 700,
            letterSpacing: "0.15em",
            textShadow: "2px 2px 0 #000, 0 0 20px rgba(245,217,139,0.6)",
          }}>YATORO</div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10, marginTop: 4,
            fontFamily: "var(--ff-body)", fontSize: 12, color: "var(--parch-300)",
          }}>
            <span style={{ color: "#f5d98b" }}>◆</span>
            <span>Clérigo · Nv. 56</span>
            <span style={{ color: "var(--gold-500)" }}>·</span>
            <span>Villa de la Seda</span>
            <span style={{ color: "var(--gold-500)" }}>·</span>
            <span style={{ color: "var(--gold-400)", fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: "0.15em" }}>
              SRV · SEDA DORADA
            </span>
          </div>
        </div>

        {/* Segmented progress bar with ornate ends */}
        <div style={{ maxWidth: 640, margin: "0 auto", display: "flex", alignItems: "center", gap: 10 }}>
          <OrnamentCap/>
          <div style={{ flex: 1, display: "flex", gap: 2, padding: "4px", background: "rgba(0,0,0,0.5)", border: "1px solid var(--gold-700)" }}>
            {[...Array(segs)].map((_, i) => (
              <div key={i} style={{
                flex: 1, height: 10,
                background: i < filled
                  ? "linear-gradient(180deg, #f5d98b, #c99a37 50%, #6e5018)"
                  : "rgba(201,154,55,0.08)",
                boxShadow: i < filled ? "0 0 8px rgba(245,217,139,0.6), inset 0 1px 0 rgba(255,235,170,0.6)" : "none",
              }}/>
            ))}
          </div>
          <OrnamentCap flip/>
          <div style={{
            minWidth: 50, textAlign: "right",
            fontFamily: "var(--ff-mono)", fontSize: 14, color: "var(--gold-300)", fontWeight: 700,
          }}>{progress}%</div>
        </div>
        <div style={{
          textAlign: "center", marginTop: 8,
          fontFamily: "var(--ff-body)", fontStyle: "italic", fontSize: 12,
          color: "var(--parch-300)", letterSpacing: "0.05em",
        }}>{stage}</div>

        {/* Rotating tip */}
        <div style={{
          maxWidth: 540, margin: "22px auto 0",
          padding: "12px 18px",
          border: "1px solid var(--gold-700)",
          background: "linear-gradient(180deg, rgba(40,25,10,0.5), rgba(20,12,6,0.7))",
          display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center",
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(245,217,139,0.25), transparent 70%)",
            border: "1px solid var(--gold-500)",
            display: "grid", placeItems: "center",
            color: "var(--gold-300)", fontSize: 18,
            textShadow: "0 0 8px rgba(245,217,139,0.8)",
          }}>※</div>
          <div>
            <div style={{
              fontFamily: "var(--ff-mono)", fontSize: 9, letterSpacing: "0.25em",
              color: "var(--gold-400)", textTransform: "uppercase",
            }}>{tip[0]}</div>
            <div style={{
              fontFamily: "var(--ff-body)", fontSize: 12, color: "var(--parch-200)",
              marginTop: 2, lineHeight: 1.5,
            }}>{tip[1]}</div>
          </div>
        </div>

        <div style={{
          textAlign: "center", marginTop: 14,
          fontFamily: "var(--ff-mono)", fontSize: 9, color: "var(--ink-300)",
          letterSpacing: "0.3em",
        }}>v0.1.0 · LEGENDS OF THE SILK CHRONICLES</div>
      </div>
    </div>
  );
}

// =========================================================
// PAUSE MENU (colored borders per option)
// =========================================================
function PauseMenu() {
  const opts = [
    { label: "CONTINUAR",        color: "#c99a37" },
    { label: "OPCIONES",         color: "#e08a3a" },
    { label: "MANUAL",           color: "#6a8dff" },
    { label: "LORE",             color: "#b166ff" },
    { label: "RANKING",          color: "#5fc07a" },
    { label: "CAMBIAR PERSONAJE",color: "#f5d98b" },
    { label: "CERRAR SESIÓN",    color: "#c14b3b" },
  ];
  return (
    <div style={{
      position: "relative", width: "100%", minHeight: "100%",
      padding: 40, display: "grid", placeItems: "center",
      background: "radial-gradient(ellipse at center, #1a2415, #0a0608)",
    }}>
      <div style={{
        width: 360,
        border: "2px solid var(--gold-400)",
        background: "rgba(10,6,4,0.92)",
        padding: "24px",
        boxShadow: "0 0 30px rgba(245,217,139,0.2), 0 20px 60px rgba(0,0,0,0.7)",
      }}>
        <div className="display" style={{
          textAlign: "center", fontSize: 28, color: "var(--gold-300)",
          letterSpacing: "0.15em", marginBottom: 20,
          textShadow: "0 0 12px rgba(245,217,139,0.5)",
        }}>PAUSADO</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {opts.map(o => (
            <button key={o.label} style={{
              padding: "12px",
              background: "rgba(0,0,0,0.6)",
              border: `1px solid ${o.color}`,
              color: o.color,
              fontFamily: "var(--ff-mono)", fontSize: 13, fontWeight: 700, letterSpacing: "0.2em",
              cursor: "pointer",
              boxShadow: `0 0 10px ${o.color}33`,
            }}>{o.label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// =========================================================
// OPTIONS PANEL (sliders + keycaps)
// =========================================================
function OptionsPanel() {
  const [vol, setVol] = useS4(37);
  const [music, setMusic] = useS4(31);
  const [fx, setFx] = useS4(32);
  const [brightness, setBrightness] = useS4(111);

  const Slider = ({ label, value, set, max = 100 }) => (
    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 50px", alignItems: "center", gap: 12, padding: "6px 0" }}>
      <div style={{ fontFamily: "var(--ff-body)", fontSize: 13, color: "var(--parch-100)" }}>{label}</div>
      <div style={{ position: "relative", height: 6, background: "rgba(201,154,55,0.2)", borderRadius: 3 }}>
        <div style={{
          width: (value / max * 100) + "%", height: "100%",
          background: "linear-gradient(90deg, #c99a37, #f5d98b)",
          borderRadius: 3,
        }}/>
        <div style={{
          position: "absolute", left: (value / max * 100) + "%", top: "50%",
          transform: "translate(-50%, -50%)",
          width: 16, height: 16, borderRadius: "50%",
          background: "radial-gradient(circle, #f5d98b, #c99a37)",
          boxShadow: "0 0 10px rgba(245,217,139,0.8)",
          cursor: "pointer",
        }}/>
      </div>
      <div style={{ textAlign: "right", fontFamily: "var(--ff-mono)", fontSize: 12, color: "var(--parch-200)" }}>{value}%</div>
    </div>
  );

  const KeyCap = ({ k }) => (
    <div style={{
      display: "inline-block", minWidth: 40, padding: "4px 10px",
      background: "linear-gradient(180deg, #f5d98b, #c99a37)",
      border: "1px solid var(--gold-600)",
      color: "#0a0604", fontFamily: "var(--ff-mono)", fontSize: 11, fontWeight: 700,
      textAlign: "center", borderRadius: 3,
      boxShadow: "inset 0 -2px 0 rgba(0,0,0,0.25)",
    }}>{k}</div>
  );

  return (
    <div style={{ padding: 32, display: "grid", placeItems: "center", background: "#0a0608", minHeight: "100%" }}>
      <div style={{
        width: 520, maxWidth: "100%",
        border: "1px solid var(--gold-500)",
        background: "linear-gradient(180deg, rgba(40,20,10,0.92), rgba(15,8,6,0.95))",
        padding: 24,
        boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div className="display" style={{ fontSize: 22, color: "var(--gold-300)", letterSpacing: "0.15em" }}>OPCIONES</div>
          <button style={{
            width: 32, height: 32, background: "rgba(0,0,0,0.4)",
            border: "1px solid var(--gold-700)", color: "var(--parch-200)", cursor: "pointer"
          }}>×</button>
        </div>

        <SectionLabel>AUDIO</SectionLabel>
        <Slider label="Volumen general" value={vol} set={setVol}/>
        <Slider label="Música" value={music} set={setMusic}/>
        <Slider label="Efectos" value={fx} set={setFx}/>

        <SectionLabel>PANTALLA</SectionLabel>
        <Slider label="Brillo" value={brightness} set={setBrightness} max={200}/>

        <SectionLabel>IDIOMA / LANGUAGE</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", alignItems: "center", gap: 12 }}>
          <div style={{ fontFamily: "var(--ff-body)", fontSize: 13, color: "var(--parch-100)" }}>Idioma</div>
          <button style={{
            padding: "8px",
            background: "linear-gradient(180deg, #3a2a10, #16100a)",
            border: "1px solid var(--gold-500)",
            color: "var(--gold-300)",
            fontFamily: "var(--ff-mono)", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em",
          }}>IDIOMA: ESPAÑOL → ENGLISH</button>
        </div>

        <SectionLabel>TECLADO / KEYBOARD</SectionLabel>
        <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--gold-500)", letterSpacing: "0.2em", marginTop: 6 }}>MOVIMIENTO</div>
        {[["Mover arriba","W"],["Mover abajo","S"],["Mover izquierda","A"],["Mover derecha","D"]].map(([l,k]) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12, alignItems: "center", padding: "4px 0" }}>
            <div style={{ fontFamily: "var(--ff-body)", fontSize: 13, color: "var(--parch-100)" }}>{l}</div>
            <KeyCap k={k}/>
          </div>
        ))}

        <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--gold-500)", letterSpacing: "0.2em", marginTop: 10 }}>COMBATE</div>
        {[["Atacar","SPACE"],["Interactuar","E"],["Recoger","R"]].map(([l,k]) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12, alignItems: "center", padding: "4px 0" }}>
            <div style={{ fontFamily: "var(--ff-body)", fontSize: 13, color: "var(--parch-100)" }}>{l}</div>
            <KeyCap k={k}/>
          </div>
        ))}

        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button style={{
            flex: 1, padding: "10px",
            background: "rgba(20,10,6,0.8)",
            border: "1px solid #c14b3b",
            color: "#c14b3b",
            fontFamily: "var(--ff-mono)", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em",
            cursor: "pointer",
          }}>RESTAURAR POR DEFECTO</button>
          <button style={{
            flex: 1, padding: "10px",
            background: "linear-gradient(180deg, #6e5018, #3a2a10)",
            border: "1px solid var(--gold-400)",
            color: "var(--gold-300)",
            fontFamily: "var(--ff-mono)", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em",
            cursor: "pointer",
          }}>GUARDAR CAMBIOS</button>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontFamily: "var(--ff-mono)", fontSize: 11, letterSpacing: "0.25em",
      color: "var(--gold-400)", marginTop: 16, marginBottom: 6,
      paddingBottom: 4, borderBottom: "1px solid rgba(201,154,55,0.2)",
    }}>{children}</div>
  );
}

// =========================================================
// SKILLS PANEL (matches ref list layout)
// =========================================================
function SkillsPanel({ cls = "cleric" }) {
  const skillSets = {
    cleric: [
      { name: "Nova Sagrada",        dmg: "510%", mp: 14, cd: "2.0s", color: "#f5d98b", icon: "nova" },
      { name: "Ira de la Luz",       dmg: "630%", mp: 22, cd: "5.0s", color: "#e08a3a", icon: "sword" },
      { name: "Sanación Divina",     dmg: "0%",   mp: 28, cd: "6.0s", color: "#5fc07a", icon: "plus" },
      { name: "Égida Divina",        atk: "+90%", mp: 30, cd: "45.0s", dur: "30s", color: "#f5d98b", icon: "shield" },
      { name: "Teletransporte Sagrado", dmg: "0%", mp: 40, cd: "180.0s", color: "#b166ff", icon: "portal" },
    ],
    warrior: [
      { name: "Filo Veloz",     dmg: "420%", mp: 10, cd: "1.5s", color: "#d7342a", icon: "sword" },
      { name: "Embate Titán",   dmg: "780%", mp: 30, cd: "8.0s", color: "#e08a3a", icon: "axe" },
      { name: "Grito de Guerra",atk: "+40%", mp: 20, cd: "30.0s", dur: "20s", color: "#f5d98b", icon: "shield" },
      { name: "Vorágine",       dmg: "320%", mp: 35, cd: "12.0s", color: "#c14b3b", icon: "spin" },
      { name: "Carga Brutal",   dmg: "550%", mp: 25, cd: "10.0s", color: "#b166ff", icon: "portal" },
    ],
    mage: [
      { name: "Bola de Fuego",  dmg: "480%", mp: 18, cd: "1.8s", color: "#ff7a39", icon: "fire" },
      { name: "Nova Glacial",   dmg: "620%", mp: 25, cd: "5.0s", color: "#79d0ff", icon: "ice" },
      { name: "Rayo Tormenta",  dmg: "800%", mp: 35, cd: "8.0s", color: "#f5d98b", icon: "lightning" },
      { name: "Escudo Arcano",  atk: "+60%", mp: 30, cd: "40.0s", dur: "25s", color: "#6a8dff", icon: "shield" },
      { name: "Teletransporte", dmg: "0%",   mp: 40, cd: "180.0s", color: "#b166ff", icon: "portal" },
    ],
    archer: [
      { name: "Flecha Precisa", dmg: "540%", mp: 12, cd: "1.5s", color: "#5fc07a", icon: "arrow" },
      { name: "Lluvia de Flechas", dmg: "380%", mp: 30, cd: "7.0s", color: "#e08a3a", icon: "arrow" },
      { name: "Sigilo",         atk: "+100%", mp: 25, cd: "30.0s", dur: "8s", color: "#b166ff", icon: "eye" },
      { name: "Tiro Venenoso",  dmg: "620%", mp: 28, cd: "6.0s", color: "#5fc07a", icon: "poison" },
      { name: "Salto Ágil",     dmg: "0%",   mp: 20, cd: "15.0s", color: "#6a8dff", icon: "portal" },
    ],
  };
  const skills = skillSets[cls];

  return (
    <div style={{ padding: 32, background: "#0a0608", minHeight: "100%" }}>
      <div style={{
        maxWidth: 860, margin: "0 auto",
        border: "1px solid var(--gold-600)",
        background: "rgba(10,6,4,0.9)",
        padding: 24,
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <div style={{ flex: 1 }}/>
          <div className="display" style={{ fontSize: 24, color: "var(--gold-300)", letterSpacing: "0.15em" }}>HABILIDADES</div>
          <div style={{ flex: 1, textAlign: "right", fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--parch-300)" }}>
            [V] Cerrar
          </div>
        </div>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <span style={{ color: "#5fc07a", fontSize: 16 }}>◆</span>
          <span style={{ fontFamily: "var(--ff-body)", fontSize: 14, color: "var(--parch-200)", marginLeft: 6 }}>
            10 puntos disponibles
          </span>
        </div>
        <hr style={{ border: "none", borderTop: "1px solid rgba(201,154,55,0.3)", marginBottom: 16 }}/>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {skills.map(s => (
            <div key={s.name} style={{
              display: "grid", gridTemplateColumns: "80px 1fr auto",
              gap: 16, alignItems: "center",
              padding: "6px 0", borderBottom: "1px solid rgba(201,154,55,0.1)",
            }}>
              <div style={{
                width: 68, height: 68, borderRadius: "50%",
                background: `radial-gradient(circle at 30% 30%, ${s.color}33, #0a0604 70%)`,
                border: `2px solid ${s.color}`,
                boxShadow: `0 0 14px ${s.color}55`,
                display: "grid", placeItems: "center",
              }}>
                <SkillGlyph icon={s.icon} color={s.color}/>
              </div>
              <div>
                <div style={{ fontFamily: "var(--ff-body)", fontSize: 18, color: "var(--parch-100)", fontWeight: 700 }}>{s.name}</div>
                <div style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--gold-300)", marginTop: 2 }}>
                  ★ MAESTRÍA ★
                </div>
                <div style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--parch-300)", marginTop: 4 }}>
                  {s.dmg && <>Daño <b style={{color:"#fff"}}>{s.dmg}</b> · </>}
                  {s.atk && <>ATK <b style={{color:"#5fc07a"}}>{s.atk}</b> {s.dur}s · </>}
                  MP <b style={{color:"#fff"}}>{s.mp}</b> · CD <b style={{color:"#fff"}}>{s.cd}</b>
                </div>
              </div>
              <button style={{
                padding: "10px 24px",
                background: "rgba(0,0,0,0.6)",
                border: "2px solid var(--gold-400)",
                color: "var(--gold-300)",
                fontFamily: "var(--ff-mono)", fontSize: 12, fontWeight: 700, letterSpacing: "0.15em",
                cursor: "pointer",
              }}>★ MAESTRÍA</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillGlyph({ icon, color }) {
  const s = 30;
  if (icon === "nova") return <svg viewBox="0 0 32 32" width={s} height={s}><g stroke={color} strokeWidth="2" fill="none"><circle cx="16" cy="16" r="4" fill={color}/><path d="M16 4 L16 12 M16 20 L16 28 M4 16 L12 16 M20 16 L28 16 M7 7 L12 12 M20 20 L25 25 M25 7 L20 12 M12 20 L7 25"/></g></svg>;
  if (icon === "sword") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M16 4 L16 22 M10 14 L22 14" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round"/></svg>;
  if (icon === "plus") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M16 6 L16 26 M6 16 L26 16" stroke={color} strokeWidth="3.5" strokeLinecap="round"/></svg>;
  if (icon === "shield") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M16 5 L26 8 L26 18 Q 26 24 16 28 Q 6 24 6 18 L 6 8 Z" stroke={color} strokeWidth="2" fill="none"/><path d="M13 15 L16 18 L20 13" stroke={color} strokeWidth="2" fill="none"/></svg>;
  if (icon === "portal") return <svg viewBox="0 0 32 32" width={s} height={s}><circle cx="16" cy="16" r="10" fill="none" stroke={color} strokeWidth="1.5"/><circle cx="16" cy="16" r="6" fill="none" stroke={color} strokeWidth="1.5"/><circle cx="16" cy="16" r="2" fill={color}/></svg>;
  if (icon === "fire") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M16 6 Q 10 12 12 18 Q 10 22 16 26 Q 22 22 20 18 Q 22 12 16 6 Z" fill={color}/></svg>;
  if (icon === "ice") return <svg viewBox="0 0 32 32" width={s} height={s}><g stroke={color} strokeWidth="2"><path d="M16 4 L16 28 M6 10 L26 22 M6 22 L26 10"/></g></svg>;
  if (icon === "lightning") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M18 4 L10 18 L15 18 L13 28 L22 14 L17 14 Z" fill={color}/></svg>;
  if (icon === "arrow") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M6 26 L26 6 M20 6 L26 6 L26 12" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round"/></svg>;
  if (icon === "eye") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M4 16 Q 16 4 28 16 Q 16 28 4 16 Z" fill="none" stroke={color} strokeWidth="2"/><circle cx="16" cy="16" r="4" fill={color}/></svg>;
  if (icon === "poison") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M16 6 Q 8 14 10 22 Q 12 28 16 28 Q 20 28 22 22 Q 24 14 16 6 Z" fill={color}/><circle cx="14" cy="18" r="1.5" fill="#000"/><circle cx="18" cy="20" r="1.2" fill="#000"/></svg>;
  if (icon === "axe") return <svg viewBox="0 0 32 32" width={s} height={s}><path d="M14 4 L14 28 M14 8 Q 22 10 24 16 Q 22 20 14 18" stroke={color} strokeWidth="2" fill="none"/></svg>;
  if (icon === "spin") return <svg viewBox="0 0 32 32" width={s} height={s}><g fill="none" stroke={color} strokeWidth="2"><path d="M16 4 Q 28 10 26 20"/><path d="M16 28 Q 4 22 6 12"/><path d="M22 6 L26 6 L26 10 M 10 26 L 6 26 L 6 22"/></g></svg>;
  return null;
}

// ---- Loading helper sprites ----
function PixelHero() {
  // 16x20 pixel hero — cleric silhouette w/ robe + halo
  const px = 4;
  const P = {
    skin: "#f0c488", robe: "#c99a37", trim: "#f5d98b", dark: "#5a3a10",
    hair: "#2a1508", halo: "#fff6c9", staff: "#8a5a20",
  };
  // rows: array of 16-char strings (space = empty)
  const rows = [
    "      hhhhhh    ",
    "     hhHHHHhh   ",
    "    hH......Hh  ",
    "    h.ssssss.h  ",
    "    .ss..ss..s  ",
    "   .s.ee.ee.s.  ",
    "   .s..mm...s.  ",
    "    ss.MM.sss   ",
    "   RRRRRRRRR    ",
    "  RTrrrrrrrTR   ",
    "  RTrr..rr.TR   ",
    "  RTr...r..TR S ",
    "  RT.......TR S ",
    "   R........R S ",
    "   R........R S ",
    "    D......D  S ",
    "    D.d..d.D  S ",
    "    ddd  ddd  S ",
    "   ddd    ddd S ",
    "  dddd    dddd  ",
  ];
  const col = { h: P.hair, H: P.halo, ".": P.skin, s: P.skin, e: "#1a0a04",
                m: "#9a3a2a", M: "#9a3a2a", R: P.robe, T: P.trim, r: P.robe,
                D: P.dark, d: P.dark, S: P.staff };
  return (
    <div style={{ imageRendering: "pixelated", filter: "drop-shadow(0 0 14px rgba(245,217,139,0.7))" }}>
      <svg width={16 * px} height={20 * px} viewBox="0 0 16 20" style={{ imageRendering: "pixelated" }}>
        {/* halo glow */}
        <circle cx="8" cy="1.5" r="3" fill="#fff6c9" opacity="0.4"/>
        {rows.map((row, y) => [...row].map((c, x) => {
          if (c === " " || !col[c]) return null;
          return <rect key={x + "-" + y} x={x} y={y} width={1} height={1} fill={col[c]}/>;
        }))}
      </svg>
    </div>
  );
}

function OrnamentDivider({ flip }) {
  return (
    <svg width="80" height="14" viewBox="0 0 80 14" style={{ transform: flip ? "scaleX(-1)" : "none" }}>
      <path d="M0 7 L60 7" stroke="#c99a37" strokeWidth="1" fill="none"/>
      <path d="M56 7 L64 2 L72 7 L64 12 Z" fill="none" stroke="#f5d98b" strokeWidth="1"/>
      <circle cx="64" cy="7" r="1.6" fill="#f5d98b"/>
      <path d="M74 7 L80 7" stroke="#c99a37" strokeWidth="1"/>
    </svg>
  );
}

function OrnamentCap({ flip }) {
  return (
    <svg width="28" height="20" viewBox="0 0 28 20" style={{ transform: flip ? "scaleX(-1)" : "none", flexShrink: 0 }}>
      <path d="M2 10 Q 8 2 14 10 Q 20 18 26 10" stroke="#c99a37" strokeWidth="1" fill="none"/>
      <circle cx="14" cy="10" r="2.5" fill="none" stroke="#f5d98b" strokeWidth="1"/>
      <circle cx="14" cy="10" r="1" fill="#f5d98b"/>
    </svg>
  );
}

Object.assign(window, { LoginScreenV2, CharacterSelectV2, LoadingScreen, PauseMenu, OptionsPanel, SkillsPanel });
