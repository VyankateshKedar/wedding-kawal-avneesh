import { useState, useEffect, useRef } from "react";

/* ── palette ── */
const RED   = "#c0392b";
const REDD  = "#922b21";
const GOLD  = "#c9a227";
const GOLDF = "#f5d16a";
const GREEN = "#3d6b4f";
const CREAM = "#fdf8f5";
const MUTED = "#777";
const TEXT  = "#1e1e1e";

const script   = { fontFamily:"'Great Vibes', cursive" };
const serif    = { fontFamily:"'Cormorant Garamond', serif" };
const playfair = { fontFamily:"'Playfair Display', serif" };

/* ══════════════════════════════════════════════════════
   ENVELOPE COVER
══════════════════════════════════════════════════════ */
function EnvelopeCover({ onReveal }) {
  const [pressed, setPressed] = useState(false);

  function tap() {
    if (pressed) return;
    setPressed(true);
    setTimeout(onReveal, 600);
  }

  return (
    <div
      onClick={tap}
      style={{
        position:"fixed", inset:0,
        background: RED,
        display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
        cursor:"pointer", userSelect:"none", overflow:"hidden",
        transform: pressed ? "scale(0.96)" : "scale(1)",
        transition: "transform 0.4s ease",
        zIndex: 50,
      }}
    >
      {/* ── gold foil lily-of-valley pattern ── */}
      <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:.22}} viewBox="0 0 480 850" preserveAspectRatio="xMidYMid slice">
        {/* scallop top */}
        {Array.from({length:15}).map((_,i)=>(
          <circle key={`st${i}`} cx={16+i*32} cy={16} r={16} fill="none" stroke={GOLDF} strokeWidth="1.2"/>
        ))}
        {/* scallop bottom */}
        {Array.from({length:15}).map((_,i)=>(
          <circle key={`sb${i}`} cx={16+i*32} cy={834} r={16} fill="none" stroke={GOLDF} strokeWidth="1.2"/>
        ))}
        {/* lily stems */}
        {[50,130,210,290,370,440].map((x,si)=>(
          <g key={`ls${si}`} transform={`translate(${x},${si%2===0?0:40})`}>
            <path d={`M0,0 Q${si%2===0?-25:25},180 ${si%2===0?15:-15},340`} fill="none" stroke={GOLDF} strokeWidth="1.3"/>
            {[0,1,2,3,4].map(j=>(
              <g key={j}>
                <ellipse cx={si%2===0?(-8+j*7):(-14+j*7)} cy={55+j*54} rx="7" ry="13"
                  fill="none" stroke={GOLDF} strokeWidth="0.9"
                  transform={`rotate(${si%2===0?(-35+j*12):(35-j*12)} ${si%2===0?(-8+j*7):(-14+j*7)} ${55+j*54})`}/>
                <circle cx={si%2===0?(-8+j*7):(-14+j*7)} cy={55+j*54} r="2.5" fill={GOLDF} opacity=".6"/>
              </g>
            ))}
          </g>
        ))}
        {/* corner flowers */}
        {[[20,40],[440,40],[20,810],[440,810]].map(([cx,cy],i)=>(
          <g key={`cf${i}`} transform={`translate(${cx},${cy})`}>
            {[0,60,120,180,240,300].map(a=>(
              <ellipse key={a} cx={Math.cos(a*Math.PI/180)*12} cy={Math.sin(a*Math.PI/180)*12}
                rx="6" ry="10" fill={GOLDF} opacity=".7"
                transform={`rotate(${a} ${Math.cos(a*Math.PI/180)*12} ${Math.sin(a*Math.PI/180)*12})`}/>
            ))}
            <circle cx={0} cy={0} r="4" fill={GOLDF}/>
          </g>
        ))}
      </svg>

      {/* ── content ── */}
      <div style={{position:"relative",zIndex:2,display:"flex",flexDirection:"column",alignItems:"center",gap:22}}>
        {/* subtitle */}
        <p style={{...serif, color:"rgba(255,255,255,.82)", fontSize:12.5, letterSpacing:.8, textAlign:"center", maxWidth:270, lineHeight:1.8}}>
          With love, the Muchal family invites you<br/>to celebrate the wedding of<br/>Kawalpreet &amp; Avneesh
        </p>

        {/* wax seal */}
        <div style={{position:"relative",width:130,height:130}}>
          <svg viewBox="0 0 130 130" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
            {/* seal base */}
            <circle cx="65" cy="65" r="62" fill={REDD}/>
            {/* notched rim */}
            {Array.from({length:24}).map((_,i)=>{
              const a=i*15*Math.PI/180;
              return <line key={i} x1={65+58*Math.cos(a)} y1={65+58*Math.sin(a)} x2={65+52*Math.cos(a)} y2={65+52*Math.sin(a)} stroke={GOLDF} strokeWidth="1.5"/>;
            })}
            <circle cx="65" cy="65" r="52" fill="none" stroke={GOLD} strokeWidth="1"/>
            <circle cx="65" cy="65" r="46" fill="none" stroke={GOLD} strokeWidth=".5" opacity=".4"/>
            {/* radial texture */}
            {Array.from({length:16}).map((_,i)=>{
              const a=i*22.5*Math.PI/180;
              return <line key={i} x1="65" y1="65" x2={65+44*Math.cos(a)} y2={65+44*Math.sin(a)} stroke={GOLDF} strokeWidth=".5" opacity=".2"/>;
            })}
          </svg>
          <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
            <span style={{...script, color:GOLDF, fontSize:40, lineHeight:1, textShadow:`0 0 12px ${GOLD}`}}>K&amp;A</span>
          </div>
        </div>

        {/* tap to reveal curved-style label */}
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:32,height:1,background:"rgba(255,255,255,.35)"}}/>
          <p style={{...serif, color:"rgba(255,255,255,.7)", fontSize:12, letterSpacing:3, fontStyle:"italic"}}>Tap to Reveal</p>
          <div style={{width:32,height:1,background:"rgba(255,255,255,.35)"}}/>
        </div>

        {/* Wedding Day banner */}
        <div style={{
          background:"rgba(255,255,255,.95)", borderRadius:6,
          padding:"10px 32px",
          boxShadow:"0 6px 24px rgba(0,0,0,.3)",
        }}>
          <span style={{...script, color:REDD, fontSize:38}}>Wedding Day</span>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   INNER CARD (brief white reveal before hero)
══════════════════════════════════════════════════════ */
function InnerCard() {
  return (
    <div style={{
      width:"100%", background:"#fff",
      border:`10px solid ${RED}`,
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      padding:"48px 24px", gap:14, minHeight:"85vh",
    }}>
      <p style={{...serif, fontSize:12.5, color:MUTED, letterSpacing:.8, textAlign:"center", lineHeight:1.8}}>
        With love, the Muchal family invites you<br/>to celebrate the wedding of<br/>Kawalpreet &amp; Avneesh
      </p>
      <div style={{width:50,height:1.5,background:RED,margin:"4px 0"}}/>
      <h1 style={{...script, fontSize:62, color:TEXT, lineHeight:1.05, textAlign:"center"}}>
        Kawalpreet<br/>&amp;<br/>Avneesh
      </h1>
      <p style={{...serif, fontSize:15, color:MUTED, letterSpacing:2.5}}>2026 · 06 · 10</p>
      <span style={{...script, color:REDD, fontSize:36, marginTop:6}}>Wedding Day</span>
      <p style={{fontSize:10.5, color:"#bbb", letterSpacing:2, marginTop:4, fontStyle:"italic"}}>
        #NeeSHKwalaLove
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   COUNTDOWN HOOK
══════════════════════════════════════════════════════ */
const WEDDING_DATE = new Date("2026-06-10T12:00:00");
function useCountdown() {
  const calc = () => {
    const d = WEDDING_DATE - Date.now();
    if (d <= 0) return { days:0, hours:0, mins:0, secs:0 };
    return {
      days:  Math.floor(d/86400000),
      hours: Math.floor((d%86400000)/3600000),
      mins:  Math.floor((d%3600000)/60000),
      secs:  Math.floor((d%60000)/1000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => { const id = setInterval(()=>setT(calc()),1000); return()=>clearInterval(id); },[]);
  return t;
}

/* ══════════════════════════════════════════════════════
   HERO SECTION
══════════════════════════════════════════════════════ */
function HeroSection() {
  const { days, hours, mins, secs } = useCountdown();

  return (
    <div style={{position:"relative",overflow:"hidden"}}>
      {/* ── floral banner ── */}
      <div style={{
        width:"100%", height:72, overflow:"hidden",
        background:"linear-gradient(90deg,#f9d7dc,#f0b8c2,#e89aaa,#f0b8c2,#f9d7dc)",
        display:"flex", alignItems:"center", flexWrap:"wrap",
        padding:"0 4px", gap:0,
      }}>
        {Array.from({length:28}).map((_,i)=>(
          <span key={i} style={{fontSize:22,lineHeight:1,filter:"saturate(1.1)",flexShrink:0}}>
            {["🌹","🌸","🌺","🌼"][i%4]}
          </span>
        ))}
      </div>

      {/* ── hero card with frosted glass ── */}
      <div style={{
        position:"relative",
        background:"linear-gradient(160deg,#b8d8d4 0%,#a0c4c0 40%,#8fb8b4 100%)",
        minHeight:"90vh", overflow:"hidden",
      }}>
        {/* Mughal palace illustration bg */}
        <svg style={{position:"absolute",bottom:0,left:0,right:0,width:"100%",opacity:.55}} viewBox="0 0 480 280" preserveAspectRatio="xMidYMax slice">
          {/* sky gradient */}
          <defs>
            <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b8d8d4" stopOpacity="0"/>
              <stop offset="100%" stopColor="#7aadaa" stopOpacity=".6"/>
            </linearGradient>
            <linearGradient id="archG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4b896"/>
              <stop offset="100%" stopColor="#b8956a"/>
            </linearGradient>
          </defs>
          <rect width="480" height="280" fill="url(#skyG)"/>
          {/* ground */}
          <rect y="230" width="480" height="50" fill="#8db88a" opacity=".8"/>
          {/* topiary bushes */}
          {[30,90,350,410].map((x,i)=>(
            <g key={i}>
              <rect x={x} y={210} width={32} height={22} fill="#5a8a56" rx={2}/>
              <ellipse cx={x+16} cy={210} rx={22} ry={26} fill="#6a9e65"/>
              <ellipse cx={x+16} cy={200} rx={15} ry={18} fill="#7ab875"/>
            </g>
          ))}
          {/* central Mughal arch palace */}
          <rect x={160} y={100} width={160} height={140} fill="url(#archG)" opacity=".9"/>
          {/* main dome */}
          <ellipse cx={240} cy={100} rx={42} ry={36} fill="#c9a07a"/>
          <ellipse cx={240} cy={100} rx={34} ry={28} fill="#d4ae8a"/>
          {/* finial */}
          <line x1={240} y1={64} x2={240} y2={82} stroke="#c9a227" strokeWidth="2"/>
          <circle cx={240} cy={62} r={4} fill={GOLD}/>
          {/* side minarets */}
          {[170,310].map((x,i)=>(
            <g key={i}>
              <rect x={x-6} y={130} width={12} height={80} fill="#c9a27a"/>
              <ellipse cx={x} cy={130} rx={9} ry={14} fill="#d4ae8a"/>
              <line x1={x} y1={116} x2={x} y2={124} stroke={GOLD} strokeWidth="1.5"/>
              <circle cx={x} cy={114} r={3} fill={GOLD}/>
            </g>
          ))}
          {/* arched windows */}
          {[180,220,260].map((x,i)=>(
            <g key={i}>
              <rect x={x} y={160} width={18} height={28} fill="rgba(0,0,0,.25)" rx={9} ry={9}/>
              <path d={`M${x},169 Q${x+9},153 ${x+18},169`} fill="rgba(0,0,0,.3)"/>
            </g>
          ))}
          {/* foreground garden path */}
          <ellipse cx={240} cy={248} rx={60} ry={10} fill="#7aad76" opacity=".6"/>
          {/* couple silhouettes */}
          <g transform="translate(215,190)">
            <ellipse cx={10} cy={2} rx={8} ry={8} fill="#6b4226"/>
            <rect x={4} y={10} width={12} height={30} fill="#8b5e3c" rx={3}/>
            <rect x={2} y={40} width={5} height={20} fill="#7a4a28"/>
            <rect x={9} y={40} width={5} height={20} fill="#7a4a28"/>
          </g>
          <g transform="translate(238,192)">
            <ellipse cx={10} cy={2} rx={7} ry={7} fill="#2c1810"/>
            <path d={`M3,10 Q10,14 17,10 L20,40 Q10,44 0,40 Z`} fill="#d4968a"/>
            <ellipse cx={10} cy={44} rx={14} ry={6} fill="#c97878" opacity=".6"/>
          </g>
          {/* peacock */}
          <g transform="translate(60,210)">
            <ellipse cx={10} cy={8} rx={6} ry={8} fill="#2e7d6f"/>
            <circle cx={10} cy={2} r={3} fill="#1a5e55"/>
            {[0,30,330,60,300].map((a,i)=>(
              <g key={i} transform={`rotate(${a} 10 28)`}>
                <line x1={10} y1={16} x2={10} y2={36} stroke="#2e7d6f" strokeWidth="1.2"/>
                <ellipse cx={10} cy={38} rx={4} ry={6} fill="#1a5e55" opacity=".8"/>
                <circle cx={10} cy={36} r={2} fill={GOLD} opacity=".7"/>
              </g>
            ))}
          </g>
        </svg>

        {/* frosted glass card */}
        <div style={{
          position:"relative", zIndex:2,
          margin:"32px 20px 0",
          background:"rgba(255,255,255,.22)",
          backdropFilter:"blur(10px)",
          WebkitBackdropFilter:"blur(10px)",
          borderRadius:20,
          border:"1px solid rgba(255,255,255,.4)",
          boxShadow:"0 8px 32px rgba(0,0,0,.12)",
          padding:"36px 24px 28px",
          textAlign:"center",
        }}>
          <h1 style={{
            ...script, color:"#fff",
            fontSize:64, lineHeight:1.0,
            textShadow:"0 2px 12px rgba(0,0,0,.18)",
          }}>
            Kawalpreet<br/>
            <span style={{fontSize:52}}>&amp;</span><br/>
            Avneesh
          </h1>
          <p style={{
            ...serif, color:"rgba(255,255,255,.9)",
            fontSize:14, fontStyle:"italic", marginTop:14, lineHeight:1.7,
          }}>
            "Together, we begin our forever."
          </p>
          <p style={{
            ...playfair, color:"rgba(255,255,255,.85)",
            fontSize:13, marginTop:8, letterSpacing:1,
          }}>
            Wednesday, 10th June 2026
          </p>

          {/* countdown grid */}
          <div style={{
            display:"grid", gridTemplateColumns:"1fr 1fr",
            gap:"10px 18px", marginTop:22,
          }}>
            {[
              {val:days,  label:"Days"},
              {val:hours, label:"Hours"},
              {val:mins,  label:"Minutes"},
              {val:secs,  label:"Seconds"},
            ].map(({val,label})=>(
              <div key={label} style={{textAlign:"center"}}>
                <div style={{
                  ...playfair, fontSize:42, fontWeight:700,
                  color:GREEN,
                  textShadow:"0 2px 6px rgba(0,0,0,.15)",
                }}>
                  {String(val).padStart(2,"0")}
                </div>
                <div style={{
                  fontSize:11, letterSpacing:2,
                  color:"rgba(255,255,255,.85)", fontWeight:300, marginTop:-4,
                }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* scroll button */}
          <div style={{marginTop:20}}>
            <a href="#moments" style={{
              display:"inline-flex", flexDirection:"column",
              alignItems:"center", gap:4,
              color:"rgba(255,255,255,.75)", textDecoration:"none",
              fontSize:11, letterSpacing:2,
            }}>
              <span>Scroll</span>
              <span style={{fontSize:18, animation:"bounce 1.6s ease-in-out infinite"}}>↓</span>
            </a>
          </div>
        </div>
        <div style={{height:240}}/>
      </div>

      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}`}</style>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   PHOTO GALLERY CAROUSEL
══════════════════════════════════════════════════════ */
const PHOTOS = [
  {
    id:0,
    label:"Sacred Journey",
    bg:"linear-gradient(135deg,#f4a261,#e76f51,#264653)",
    svg: (
      <svg viewBox="0 0 320 220" style={{width:"100%",height:"100%"}}>
        <defs>
          <linearGradient id="g0a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#87CEEB"/><stop offset="100%" stopColor="#4a90d9"/></linearGradient>
          <linearGradient id="g0b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c9956b"/><stop offset="100%" stopColor="#a0724a"/></linearGradient>
        </defs>
        <rect width="320" height="220" fill="url(#g0a)"/>
        <rect y="160" width="320" height="60" fill="#5a8a4a"/>
        {/* Cathedral */}
        <rect x="100" y="60" width="120" height="110" fill="url(#g0b)"/>
        <polygon points="160,10 100,60 220,60" fill="#b8845a"/>
        <circle cx="160" cy="55" r="18" fill="url(#g0a)"/>
        {[120,160,200].map((x,i)=><rect key={i} x={x-8} y={100} width={16} height={40} rx={8} fill="rgba(0,0,0,.25)"/>)}
        {/* Twin towers */}
        {[105,215].map((x,i)=>(
          <g key={i}>
            <rect x={x-10} y={70} width={20} height={80} fill="#c08a60"/>
            <polygon points={`${x-10},70 ${x+10},70 ${x},45`} fill="#b07550"/>
            <circle cx={x} cy={43} r={3} fill={GOLD}/>
          </g>
        ))}
        {/* couple */}
        <g transform="translate(138,148)">
          <circle cx={8} cy={4} r={7} fill="#2c4a7c"/>
          <rect x={2} y={11} width={12} height={22} fill="#2c4a7c" rx={3}/>
        </g>
        <g transform="translate(158,150)">
          <circle cx={8} cy={4} r={6} fill="#1e1e1e"/>
          <path d="M0,10 Q8,14 16,10 L18,32 Q8,36 -2,32 Z" fill="#fff" opacity=".9"/>
        </g>
        {/* trees */}
        {[40,60,240,265].map((x,i)=>(
          <g key={i}><rect x={x-3} y={130} width={6} height={40} fill="#5a6a3a"/><ellipse cx={x} cy={128} rx={18} ry={24} fill="#6a8a4a"/></g>
        ))}
      </svg>
    ),
  },
  {
    id:1,
    label:"Our Forever",
    bg:"linear-gradient(135deg,#ff7043,#ff8f00,#e53935)",
    svg: (
      <svg viewBox="0 0 320 220" style={{width:"100%",height:"100%"}}>
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6b35"/>
            <stop offset="50%" stopColor="#ff8c42"/>
            <stop offset="100%" stopColor="#1a1a2e"/>
          </linearGradient>
        </defs>
        <rect width="320" height="220" fill="url(#g1)"/>
        {/* sun glow */}
        <circle cx="160" cy="110" r="55" fill="#ffb347" opacity=".5"/>
        <circle cx="160" cy="110" r="38" fill="#ffd700" opacity=".4"/>
        {/* harbour bridge silhouette */}
        <path d="M0,140 Q80,80 160,120 Q240,80 320,140 L320,220 L0,220Z" fill="#1a1a2e" opacity=".85"/>
        <path d="M60,140 Q160,70 260,140" fill="none" stroke="#333" strokeWidth="6"/>
        {/* bridge cables */}
        {Array.from({length:8}).map((_,i)=>(
          <line key={i} x1={60+i*28} y1={140} x2={160} y2={78} stroke="#444" strokeWidth="1.2" opacity=".7"/>
        ))}
        {Array.from({length:8}).map((_,i)=>(
          <line key={i} x1={260-i*28} y1={140} x2={160} y2={78} stroke="#444" strokeWidth="1.2" opacity=".7"/>
        ))}
        {/* couple silhouette */}
        <g transform="translate(140,100)">
          <circle cx={10} cy={4} r={8} fill="#0d0d0d"/>
          <rect x={4} y={12} width={12} height={30} fill="#0d0d0d" rx={2}/>
          <circle cx={22} cy={4} r={7} fill="#0d0d0d"/>
          <path d="M14,12 Q22,16 30,12 L32,42 Q22,46 12,42 Z" fill="#1a1a1a"/>
        </g>
        {/* stars */}
        {[[20,20],[40,35],[280,18],[300,40],[100,15],[220,10]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r={1.5} fill="white" opacity=".8"/>
        ))}
        <text x="160" y="195" textAnchor="middle" fill="rgba(255,255,255,.7)" fontSize="11" fontFamily="'Great Vibes',cursive">Our Beautiful Sunset</text>
      </svg>
    ),
  },
  {
    id:2,
    label:"Gurudwara Blessings",
    bg:"linear-gradient(135deg,#fffde7,#fff9c4,#f9a825)",
    svg: (
      <svg viewBox="0 0 320 220" style={{width:"100%",height:"100%"}}>
        <defs>
          <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff8e1"/>
            <stop offset="100%" stopColor="#ffe082"/>
          </linearGradient>
        </defs>
        <rect width="320" height="220" fill="url(#g2)"/>
        {/* Gurudwara */}
        <rect x="90" y="80" width="140" height="110" fill="#f5e6d0"/>
        {/* Main dome */}
        <ellipse cx="160" cy="80" rx="48" ry="40" fill="#e8d4b4"/>
        <ellipse cx="160" cy="80" rx="36" ry="30" fill="#f0dfc4"/>
        <line x1="160" y1="40" x2="160" y2="58" stroke={GOLD} strokeWidth="3"/>
        <circle cx="160" cy="38" r="6" fill={GOLD}/>
        {/* Nishan Sahib */}
        <line x1="210" y1="50" x2="210" y2="130" stroke="#4a7a8a" strokeWidth="2.5"/>
        <path d="M200,55 L220,65 L210,58Z" fill="#4a7a8a"/>
        <circle cx="210" cy="52" r="4" fill={GOLD}/>
        {/* side towers */}
        {[105,215].map((x,i)=>(
          <g key={i}>
            <rect x={x-9} y={90} width={18} height={70} fill="#e8d4b4"/>
            <ellipse cx={x} cy={90} rx={12} ry={14} fill="#ead6b6"/>
            <line x1={x} y1={76} x2={x} y2={84} stroke={GOLD} strokeWidth="1.5"/>
            <circle cx={x} cy={74} r={3} fill={GOLD}/>
          </g>
        ))}
        {/* arched entrance */}
        <rect x="148" y="155" width="24" height="35" rx="12" fill="rgba(0,0,0,.18)"/>
        {/* decorative arches */}
        {[110,145,175,210].map((x,i)=>(
          <path key={i} d={`M${x},130 Q${x+10},112 ${x+20},130`} fill="none" stroke={GOLD} strokeWidth="1.2"/>
        ))}
        {/* Ardas couple */}
        <g transform="translate(125,155)" opacity=".9">
          <circle cx={8} cy={3} r={6} fill="#8b2500"/>
          <path d="M2,9 Q8,12 14,9 L15,35 Q8,38 1,35Z" fill="#dc143c" opacity=".8"/>
        </g>
        <g transform="translate(148,155)" opacity=".9">
          <circle cx={8} cy={3} r={6} fill="#4a3000"/>
          <rect x={2} y={9} width={12} height={26} fill="#8b6914" rx={2}/>
        </g>
        {/* sarovar */}
        <ellipse cx="160" cy="205" rx="90" ry="12" fill="#7ab8d8" opacity=".5"/>
        <text x="160" y="215" textAnchor="middle" fill={GOLD} fontSize="8" opacity=".8">✦ ੴ ✦</text>
      </svg>
    ),
  },
  {
    id:3,
    label:"Sangeet Night",
    bg:"linear-gradient(135deg,#0d0d0d,#1a1a2e,#16213e)",
    svg: (
      <svg viewBox="0 0 320 220" style={{width:"100%",height:"100%"}}>
        <defs>
          <radialGradient id="g3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2d1b69"/>
            <stop offset="100%" stopColor="#0d0d0d"/>
          </radialGradient>
        </defs>
        <rect width="320" height="220" fill="url(#g3)"/>
        {/* chandelier lights */}
        {[80,160,240].map((x,i)=>(
          <g key={i}>
            <line x1={x} y1={0} x2={x} y2={30} stroke="#d4af37" strokeWidth="1.5"/>
            <ellipse cx={x} cy={35} rx={20} ry={10} fill="#c9a227" opacity=".7"/>
            {[-12,-6,0,6,12].map((dx,j)=>(
              <g key={j}><line x1={x+dx} y1={35} x2={x+dx} y2={50+j*2} stroke="#d4af37" strokeWidth="0.8"/>
              <circle cx={x+dx} cy={52+j*2} r={2} fill="#ffd700" opacity=".9"/></g>
            ))}
          </g>
        ))}
        {/* rose canopy */}
        <rect width="320" height="25" fill="#1a3a1a" opacity=".8"/>
        {[15,45,80,115,150,185,220,255,290].map((x,i)=>(
          <text key={i} x={x} y={20} fontSize="14" fill={i%2===0?"#e74c3c":"#ff6b81"}>🌹</text>
        ))}
        {/* dance floor */}
        <rect y="165" width="320" height="55" fill="#0a0a1a"/>
        {Array.from({length:5}).map((_,i)=>Array.from({length:7}).map((_,j)=>(
          <rect key={`${i}${j}`} x={j*46} y={165+i*11} width={46} height={11}
            fill={(i+j)%2===0?"rgba(255,255,255,.04)":"rgba(0,0,0,.3)"}/>
        )))}
        {/* gold arches */}
        {[70,160,250].map((x,i)=>(
          <path key={i} d={`M${x-40},220 Q${x},80 ${x+40},220`} fill="none" stroke={GOLD} strokeWidth="1.2" opacity=".5"/>
        ))}
        {/* dancing couple */}
        <g transform="translate(128,100)">
          <circle cx={12} cy={6} r={9} fill="#1a1a1a"/>
          <rect x={5} y={15} width={14} height={35} fill="#0d0d0d" rx={2}/>
          <rect x={4} y={50} width={6} height={22} fill="#0d0d0d"/>
          <rect x={12} y={50} width={6} height={22} fill="#0d0d0d"/>
          <rect x={-2} y={18} width={8} height={26} fill="#0d0d0d" rx={2}/>
          <rect x={18} y={20} width={8} height={24} fill="#0d0d0d" rx={2}/>
        </g>
        <g transform="translate(160,104)">
          <circle cx={10} cy={5} r={8} fill="#2c1810"/>
          <path d="M-4,13 Q10,18 24,13 L28,60 Q10,66 -8,60 Z" fill="#d4af37" opacity=".85"/>
          <path d="M-4,13 Q10,18 24,13 Q20,28 10,22 Q0,28 -4,13Z" fill="#e8c84a" opacity=".7"/>
          <rect x={3} y={60} width={6} height={20} fill="#b8950a"/>
          <rect x={11} y={60} width={6} height={20} fill="#b8950a"/>
          {/* twirl arm */}
          <line x1={24} y1={18} x2={44} y2={4} stroke="#d4af37" strokeWidth="2"/>
          <circle cx={46} cy={3} r={3} fill={GOLD}/>
        </g>
        {/* stars */}
        {[[20,60],[290,45],[50,100],[275,110],[140,62],[200,55]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r={1.2} fill="white" opacity={.6+i*.05}/>
        ))}
        <text x="160" y="160" textAnchor="middle" fontFamily="'Great Vibes',cursive" fill={GOLD} fontSize="13">#NeeSHKwalaLove</text>
      </svg>
    ),
  },
];

function Gallery() {
  const [idx, setIdx] = useState(0);
  const startX = useRef(null);

  const prev = () => setIdx(i => (i-1+PHOTOS.length)%PHOTOS.length);
  const next = () => setIdx(i => (i+1)%PHOTOS.length);

  return (
    <div id="moments" style={{background:"#fff", padding:"48px 0 36px"}}>
      <h2 style={{
        ...script, fontSize:46, color:TEXT,
        textAlign:"center", marginBottom:6,
      }}>Our Beautiful Moments</h2>
      <div style={{width:60,height:2,background:GREEN,margin:"0 auto 28px"}}/>

      {/* slide */}
      <div style={{position:"relative", overflow:"hidden", margin:"0 20px"}}>
        <div
          style={{
            borderRadius:16,overflow:"hidden",
            boxShadow:"0 8px 32px rgba(0,0,0,.12)",
            height:240, position:"relative",
            userSelect:"none",
          }}
          onTouchStart={e=>startX.current=e.touches[0].clientX}
          onTouchEnd={e=>{
            if(startX.current===null)return;
            const d=startX.current-e.changedTouches[0].clientX;
            if(Math.abs(d)>40){d>0?next():prev();}
            startX.current=null;
          }}
        >
          {PHOTOS[idx].svg}
        </div>
        {/* arrows */}
        {["◀","▶"].map((ch,i)=>(
          <button key={i} onClick={i===0?prev:next} style={{
            position:"absolute", top:"50%", [i===0?"left":"right"]:6,
            transform:"translateY(-50%)",
            width:34,height:34,borderRadius:"50%",
            background:"rgba(255,255,255,.85)",
            border:"none",cursor:"pointer",
            fontSize:14,color:TEXT,
            boxShadow:"0 2px 8px rgba(0,0,0,.15)",
            display:"flex",alignItems:"center",justifyContent:"center",
          }}>{ch}</button>
        ))}
      </div>

      {/* caption */}
      <p style={{...serif,textAlign:"center",color:MUTED,fontSize:13,fontStyle:"italic",margin:"10px 20px 0"}}>
        "{PHOTOS[idx].label}"
      </p>

      {/* dots */}
      <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:12}}>
        {PHOTOS.map((_,i)=>(
          <div key={i} onClick={()=>setIdx(i)} style={{
            width:i===idx?22:8, height:8, borderRadius:4,
            background:i===idx?GREEN:"#ddd",
            cursor:"pointer", transition:"all .3s",
          }}/>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   CELEBRATION SECTION HEADER
══════════════════════════════════════════════════════ */
function CelebrationHeader() {
  return (
    <div style={{
      background: CREAM,
      padding:"40px 28px 28px",
      textAlign:"center",
      borderTop:`3px solid ${RED}`,
    }}>
      {/* quote from gallery */}
      <p style={{
        ...serif, fontSize:14, color:MUTED, fontStyle:"italic",
        lineHeight:1.7, marginBottom:28,
      }}>
        "A moment captured in time,<br/>forever in our hearts"
      </p>
      <h2 style={{...script, fontSize:50, color:TEXT, lineHeight:1.1}}>
        The Celebration<br/>Unfolds
      </h2>
      <div style={{width:50,height:1.5,background:RED,margin:"12px auto 10px"}}/>
      <p style={{...serif, fontSize:13.5, color:MUTED, lineHeight:1.7}}>
        A day of sacred tradition and joyful celebration —<br/>
        we invite you to share in our joy.
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   EVENT DAY CARD
══════════════════════════════════════════════════════ */
function EventCard({ dayNum, event }) {
  const { title, day, date, month, year, times, venue, mapsUrl, illustration, venuePhoto } = event;

  return (
    <div style={{background:"#fff", padding:"36px 0 28px"}}>
      {/* day label */}
      <h3 style={{
        ...script, fontSize:42, color:TEXT,
        textAlign:"center", marginBottom:20,
      }}>
        Day {dayNum}
      </h3>

      {/* illustrated event card */}
      <div style={{
        margin:"0 20px",
        borderRadius:16, overflow:"hidden",
        boxShadow:"0 8px 28px rgba(0,0,0,.12)",
        position:"relative",
      }}>
        {/* illustration */}
        <div style={{height:300, position:"relative"}}>
          {illustration}
          {/* overlay text */}
          <div style={{
            position:"absolute", inset:0,
            background:"linear-gradient(to bottom, rgba(0,0,0,.08) 0%, rgba(0,0,0,.45) 100%)",
          }}/>
          <div style={{
            position:"absolute", top:20, left:0, right:0,
            textAlign:"center", padding:"0 16px",
          }}>
            <h4 style={{...script, color:"#fff", fontSize:36, lineHeight:1.1,
              textShadow:"0 2px 8px rgba(0,0,0,.5)"}}>
              {title}
            </h4>
          </div>
          {/* date strip */}
          <div style={{
            position:"absolute", bottom:0, left:0, right:0,
            padding:"12px 20px",
            background:"rgba(255,255,255,.12)", backdropFilter:"blur(6px)",
            WebkitBackdropFilter:"blur(6px)",
          }}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:16,marginBottom:4}}>
              <span style={{...playfair,color:"rgba(255,255,255,.85)",fontSize:12,letterSpacing:1}}>{day}</span>
              <span style={{
                ...playfair,color:"#fff",fontSize:42,fontWeight:700,lineHeight:1,
                textShadow:"0 2px 6px rgba(0,0,0,.3)",
              }}>{date}</span>
              <span style={{...playfair,color:"rgba(255,255,255,.85)",fontSize:12,letterSpacing:1}}>{month}</span>
            </div>
            <div style={{textAlign:"center"}}>
              <div style={{height:1,background:"rgba(255,255,255,.35)",margin:"4px 0"}}/>
              <span style={{...playfair,color:"rgba(255,255,255,.7)",fontSize:10,letterSpacing:1}}>{year}</span>
            </div>
            {times.map((t,i)=>(
              <p key={i} style={{...serif,color:"#fff",fontSize:13.5,textAlign:"center",fontWeight:600,marginTop:4}}>
                {t}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* venue photo + info */}
      {venuePhoto && (
        <div style={{margin:"16px 20px 0",borderRadius:12,overflow:"hidden",height:160}}>
          {venuePhoto}
        </div>
      )}

      <div style={{textAlign:"center",padding:"14px 28px 0"}}>
        <p style={{...script,fontSize:22,color:TEXT,lineHeight:1.5}}>{venue}</p>
        <a href={mapsUrl} target="_blank" rel="noreferrer" style={{
          display:"inline-block", marginTop:10,
          border:`1px solid ${TEXT}`, borderRadius:999,
          padding:"7px 24px",
          ...serif, fontSize:13, color:TEXT, textDecoration:"none",
          letterSpacing:.5,
        }}>See on Maps</a>
      </div>
    </div>
  );
}

/* ── SVG illustrations ── */
const AkhandPathIllus = (
  <svg viewBox="0 0 400 300" style={{width:"100%",height:"100%"}}>
    <defs>
      <linearGradient id="apG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e8f4f0"/><stop offset="100%" stopColor="#c8e8e0"/>
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#apG)"/>
    {/* Gurudwara exterior daylight */}
    <rect x="100" y="80" width="200" height="180" fill="#f5ead8"/>
    {/* dome */}
    <ellipse cx="200" cy="80" rx="60" ry="50" fill="#e8d8b8"/>
    <ellipse cx="200" cy="80" rx="46" ry="38" fill="#f0e4c8"/>
    <line x1="200" y1="30" x2="200" y2="48" stroke={GOLD} strokeWidth="3"/>
    <circle cx="200" cy="28" r="7" fill={GOLD}/>
    {/* Nishan Sahib flag */}
    <line x1="270" y1="50" x2="270" y2="140" stroke="#5a8a9a" strokeWidth="3"/>
    <path d="M258,54 L282,64 L270,56Z" fill="#5a8a9a"/>
    <circle cx="270" cy="50" r="5" fill={GOLD}/>
    {/* side towers */}
    {[115,285].map((x,i)=>(
      <g key={i}>
        <rect x={x-12} y={100} width={24} height={90} fill="#e8d8b8"/>
        <ellipse cx={x} cy={100} rx={16} ry={18} fill="#f0e4c8"/>
        <line x1={x} y1={82} x2={x} y2={92} stroke={GOLD} strokeWidth="2"/>
        <circle cx={x} cy={80} r={4} fill={GOLD}/>
      </g>
    ))}
    {/* arched windows */}
    {[145,195,245].map((x,i)=>(
      <rect key={i} x={x} y={140} width={20} height={32} rx={10} fill="rgba(0,0,0,.15)"/>
    ))}
    {/* entrance */}
    <rect x="183" y="210" width="34" height="50" rx="17" fill="rgba(0,0,0,.18)"/>
    {/* Ardas couple silhouette */}
    <g transform="translate(148,198)" opacity=".9">
      <circle cx={10} cy={4} r={8} fill="#8b0000"/>
      <path d="M2,12 Q10,15 18,12 L20,42 Q10,46 0,42Z" fill="#dc143c" opacity=".85"/>
    </g>
    <g transform="translate(176,198)" opacity=".9">
      <circle cx={10} cy={4} r={8} fill="#2c4000"/>
      <rect x={3} y={12} width={14} height={30} fill="#4a7c28" rx={2}/>
    </g>
    {/* lotus pond */}
    <ellipse cx="200" cy="285" rx="110" ry="14" fill="#7ab8cc" opacity=".6"/>
    {[140,165,190,215,240].map((x,i)=>(
      <g key={i}><ellipse cx={x} cy={284} rx={8} ry={5} fill="#de8aaa" opacity=".7"/>
      <ellipse cx={x} cy={283} rx={5} ry={3} fill="#f0b0c8" opacity=".8"/></g>
    ))}
    {/* sarovar reflection */}
    <ellipse cx="200" cy="288" rx="100" ry="8" fill="#5a98aa" opacity=".3"/>
    {/* marigold garlands */}
    <path d="M100,80 Q200,50 300,80" fill="none" stroke="#f5a623" strokeWidth="4" opacity=".7" strokeDasharray="4 3"/>
    {/* IK Onkar symbol */}
    <text x="200" y="52" textAnchor="middle" fill={GOLD} fontSize="22" fontWeight="bold" opacity=".8">ੴ</text>
  </svg>
);

const SangeetIllus = (
  <svg viewBox="0 0 400 300" style={{width:"100%",height:"100%"}}>
    <defs>
      <radialGradient id="sangG" cx="50%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#1a0033"/><stop offset="100%" stopColor="#050010"/>
      </radialGradient>
    </defs>
    <rect width="400" height="300" fill="url(#sangG)"/>
    {/* rose canopy */}
    <rect width="400" height="32" fill="#0d1f0d" opacity=".9"/>
    {[10,50,90,130,170,210,250,290,330,370].map((x,i)=>(
      <text key={i} x={x} y={26} fontSize="20" fill={i%2===0?"#c0392b":"#e74c3c"}>🌹</text>
    ))}
    {/* crystal chandeliers */}
    {[80,200,320].map((x,i)=>(
      <g key={i}>
        <line x1={x} y1={0} x2={x} y2={32} stroke={GOLD} strokeWidth="1.5"/>
        <ellipse cx={x} cy={42} rx={22} ry={10} fill="#c9a227" opacity=".75"/>
        {[-14,-7,0,7,14].map((dx,j)=>(
          <g key={j}>
            <line x1={x+dx} y1={42} x2={x+dx} y2={62+j} stroke={GOLD} strokeWidth=".8"/>
            <ellipse cx={x+dx} cy={64+j} rx={3} ry={4.5} fill="#b8dce8" opacity=".8"/>
            <circle cx={x+dx} cy={63+j} r={1.5} fill="white" opacity=".6"/>
          </g>
        ))}
      </g>
    ))}
    {/* dance floor */}
    <rect y="230" width="400" height="70" fill="#0a0015"/>
    {Array.from({length:5}).map((_,i)=>Array.from({length:9}).map((_,j)=>(
      <rect key={`${i}${j}`} x={j*45} y={230+i*14} width={45} height={14}
        fill={(i+j)%2===0?"rgba(255,255,255,.04)":"rgba(0,0,0,.4)"}/>
    )))}
    {/* gold arch frames */}
    {[80,200,320].map((x,i)=>(
      <g key={i}>
        <path d={`M${x-50},300 Q${x},120 ${x+50},300`} fill="none" stroke={GOLD} strokeWidth="1.5" opacity=".45"/>
        {/* crystal drops in arch */}
        {[-20,-10,0,10,20].map((dx,j)=>(
          <line key={j} x1={x+dx} y1={70+j*5} x2={x+dx} y2={90+j*5} stroke={GOLD} strokeWidth=".8" opacity=".4"/>
        ))}
      </g>
    ))}
    {/* rose walls left/right */}
    {[0,370].map((x,si)=>(
      <g key={si}>
        {[80,120,160,200,240].map((y,i)=>(
          <text key={i} x={x} y={y} fontSize="18" fill={i%2===0?"#c0392b":"#e74c3c"} opacity=".9">🌹</text>
        ))}
      </g>
    ))}
    {/* dancing couple */}
    <g transform="translate(154,130)">
      {/* groom */}
      <circle cx={14} cy={6} r={10} fill="#0d0d0d"/>
      <rect x={6} y={16} width={16} height={42} fill="#0d0d0d" rx={2}/>
      <rect x={4} y={58} width={7} height={28} fill="#0d0d0d"/>
      <rect x={13} y={58} width={7} height={28} fill="#0d0d0d"/>
      {/* arm up */}
      <line x1={22} y1={22} x2={40} y2={8} stroke="#0d0d0d" strokeWidth="5" strokeLinecap="round"/>
      <circle cx={42} cy={6} r={4} fill="#0d0d0d"/>
    </g>
    <g transform="translate(192,136)">
      {/* bride */}
      <circle cx={10} cy={5} r={8} fill="#2c1810"/>
      <path d="M-6,13 Q10,18 26,13 L30,65 Q10,72 -10,65 Z" fill={GOLD} opacity=".88"/>
      <path d="M-6,13 Q10,18 26,13 Q22,30 10,24 Q-2,30 -6,13Z" fill="#f5d16a" opacity=".7"/>
      {/* flowing skirt */}
      <path d="M-10,65 Q10,80 30,65 Q40,90 10,100 Q-20,90 -10,65Z" fill={GOLD} opacity=".6"/>
      <rect x={2} y={65} width={7} height={28} fill="#b8950a"/>
      <rect x={11} y={65} width={7} height={28} fill="#b8950a"/>
    </g>
    {/* sparkles */}
    {[[30,80],[360,90],[60,150],[340,160],[100,200],[300,195]].map(([x,y],i)=>(
      <text key={i} x={x} y={y} fontSize="10" fill={GOLDF} opacity={.5+i*.06}>✦</text>
    ))}
    <text x="200" y="225" textAnchor="middle" fontFamily="'Great Vibes',cursive" fill={GOLD} fontSize="16">#NeeSHKwalaLove</text>
  </svg>
);

const AnandKarajIllus = (
  <svg viewBox="0 0 400 300" style={{width:"100%",height:"100%"}}>
    <defs>
      <linearGradient id="akG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0d1b3e"/><stop offset="60%" stopColor="#1a3060"/><stop offset="100%" stopColor="#0a0f2a"/>
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#akG)"/>
    {/* stars */}
    {[[30,20],[80,15],[150,25],[220,10],[290,20],[350,15],[60,50],[180,45],[310,55],[40,90],[350,80]].map(([x,y],i)=>(
      <circle key={i} cx={x} cy={y} r={1.5} fill="white" opacity={.5+.05*i}/>
    ))}
    {/* golden chandeliers / diyas */}
    {[60,130,200,270,340].map((x,i)=>(
      <g key={i}>
        <ellipse cx={x} cy={22} rx={16} ry={8} fill="#c9a227" opacity=".7"/>
        {[-8,-3,0,3,8].map((dx,j)=>(
          <g key={j}>
            <line x1={x+dx} y1={22} x2={x+dx} y2={38} stroke={GOLD} strokeWidth=".8"/>
            <ellipse cx={x+dx} cy={40} rx={3} ry={4} fill="#ffb347" opacity=".9"/>
            <circle cx={x+dx} cy={38} r={1.5} fill="#fff7" opacity=".8"/>
          </g>
        ))}
      </g>
    ))}
    {/* hanging marigold strings */}
    {[50,100,150,200,250,300,350].map((x,i)=>(
      <path key={i} d={`M${x-20},0 Q${x},25 ${x+20},0`} fill="none" stroke="#f5a623" strokeWidth="2" opacity=".6"/>
    ))}
    {/* Palace/Gurudwara silhouette lit up */}
    <rect x="80" y="120" width="240" height="150" fill="#1e2d50" opacity=".95"/>
    {/* main dome lit */}
    <ellipse cx="200" cy="120" rx="70" ry="55" fill="#243260"/>
    <ellipse cx="200" cy="120" rx="54" ry="42" fill="#2e3e70"/>
    <circle cx="200" cy="120" r="20" fill="#f5a623" opacity=".3"/>
    <line x1="200" y1="65" x2="200" y2="84" stroke={GOLD} strokeWidth="3"/>
    <circle cx="200" cy="63" r="7" fill={GOLD}/>
    {/* lit windows */}
    {[105,145,185,225,265,295].map((x,i)=>(
      <rect key={i} x={x} y={155} width={18} height={28} rx={9}
        fill="#f5a623" opacity={.35+.1*(i%2)}/>
    ))}
    {/* side towers */}
    {[100,300].map((x,i)=>(
      <g key={i}>
        <rect x={x-14} y={140} width={28} height={120} fill="#1e2d50"/>
        <ellipse cx={x} cy={140} rx={18} ry={22} fill="#243260"/>
        <circle cx={x} cy={140} r={8} fill="#f5a623" opacity=".25"/>
        <line x1={x} y1={118} x2={x} y2={130} stroke={GOLD} strokeWidth="2"/>
        <circle cx={x} cy={116} r={4} fill={GOLD}/>
      </g>
    ))}
    {/* sarovar reflection */}
    <ellipse cx="200" cy="285" rx="130" ry="14" fill="#1a3060" opacity=".8"/>
    <ellipse cx="200" cy="285" rx="100" ry="8" fill="#c9a227" opacity=".15"/>
    {/* sky lanterns floating */}
    {[[100,170],[160,150],[240,160],[310,175],[70,200],[340,195]].map(([x,y],i)=>(
      <g key={i} transform={`translate(${x},${y})`}>
        <ellipse cx={0} cy={0} rx={7} ry={10} fill="#f5a623" opacity=".7"/>
        <ellipse cx={0} cy={-5} rx={5} ry={4} fill="#ffcc44" opacity=".6"/>
        <line x1={0} y1={10} x2={0} y2={16} stroke="#f5a623" strokeWidth=".8" opacity=".5"/>
      </g>
    ))}
    {/* bride & groom silhouette */}
    <g transform="translate(166,200)">
      {/* groom */}
      <circle cx={10} cy={4} r={8} fill="#2c1810"/>
      <rect x={3} y={12} width={14} height={38} fill="#8b1a1a" rx={2}/>
      <rect x={2} y={50} width={6} height={22} fill="#6a1414"/>
      <rect x={9} y={50} width={6} height={22} fill="#6a1414"/>
    </g>
    <g transform="translate(192,204)">
      {/* bride */}
      <circle cx={10} cy={4} r={8} fill="#2c1810"/>
      <path d="M0,12 Q10,16 20,12 L22,50 Q10,54 -2,50Z" fill="#8b0000" opacity=".9"/>
      <path d="M-4,50 Q10,62 24,50 Q20,72 10,80 Q0,72 -4,50Z" fill="#6a0000" opacity=".8"/>
    </g>
    {/* IK Onkar */}
    <text x="200" y="114" textAnchor="middle" fill={GOLDF} fontSize="20" opacity=".7">ੴ</text>
  </svg>
);

/* venue photos (illustrated) */
const VenueGurudwara = (
  <svg viewBox="0 0 400 160" style={{width:"100%",height:"100%"}}>
    <rect width="400" height="160" fill="#e8f0f8"/>
    {[0,80,160,240,320].map((x,i)=>(
      <g key={i}>
        <rect x={x} y={0} width={80} height={160} fill={`hsl(${210+i*5},${30+i*5}%,${75+i*3}%)`}/>
        <rect x={x+8} y={20} width={64} height={120} fill={`hsl(${210+i*5},${20+i*5}%,${85+i*2}%)`}/>
        {[x+14,x+38].map((wx,wi)=>(
          <rect key={wi} x={wx} y={35} width={20} height={30} rx={10}
            fill={`hsl(${240},50%,${60-wi*5}%)`} opacity=".5"/>
        ))}
      </g>
    ))}
    <rect y={110} width={400} height={50} fill="#9ec8e8" opacity=".7"/>
    <text x="200" y="148" textAnchor="middle" fill="rgba(255,255,255,.7)" fontSize="11" fontFamily="'Lato',sans-serif" letterSpacing="1">GURUDWARA</text>
  </svg>
);

const VenueCorinthians = (
  <svg viewBox="0 0 400 160" style={{width:"100%",height:"100%"}}>
    <rect width="400" height="160" fill="#12003a"/>
    {/* purple/pink lit banquet */}
    <rect y="60" width="400" height="100" fill="#1a0050" opacity=".8"/>
    {/* ceiling drapes */}
    {[0,80,160,240,320].map((x,i)=>(
      <path key={i} d={`M${x},0 Q${x+40},55 ${x+80},0`} fill="#6a0080" opacity=".7"/>
    ))}
    {/* chandeliers */}
    {[80,200,320].map((x,i)=>(
      <g key={i}>
        <circle cx={x} cy={30} r={14} fill="#f0e080" opacity=".6"/>
        <circle cx={x} cy={30} r={8} fill="#fff" opacity=".4"/>
        {[-10,-5,0,5,10].map((dx,j)=>(
          <line key={j} x1={x+dx} y1={44} x2={x+dx} y2={60} stroke="#f0c040" strokeWidth=".8" opacity=".7"/>
        ))}
      </g>
    ))}
    {/* tables */}
    {[60,150,240,330].map((x,i)=>(
      <g key={i}>
        <ellipse cx={x} cy={130} rx={28} ry={8} fill="#3a0060" opacity=".9"/>
        <rect x={x-4} y={95} width={8} height={35} fill="#2a0040"/>
      </g>
    ))}
    {/* ambient glow */}
    <ellipse cx="200" cy="100" rx="180" ry="60" fill="#c850c0" opacity=".1"/>
    <text x="200" y="152" textAnchor="middle" fill="rgba(255,255,255,.5)" fontSize="11" fontFamily="'Lato',sans-serif" letterSpacing="1">THE IMPERIAL HALL · CORINTHIANS CLUB</text>
  </svg>
);

const VenueHollywood = (
  <svg viewBox="0 0 400 160" style={{width:"100%",height:"100%"}}>
    <rect width="400" height="160" fill="#f5e8d0"/>
    {/* Gurudwara facade */}
    <rect x="80" y="20" width="240" height="130" fill="#e8d8b8"/>
    <ellipse cx="200" cy="20" rx="55" ry="42" fill="#e0c898"/>
    <ellipse cx="200" cy="20" rx="42" ry="32" fill="#ecd8a8"/>
    <line x1="200" y1="-22" x2="200" y2="-8" stroke={GOLD} strokeWidth="3"/>
    <circle cx="200" cy="-24" r="6" fill={GOLD}/>
    {[115,285].map((x,i)=>(
      <g key={i}>
        <rect x={x-10} y={50} width={20} height={90} fill="#e0c898"/>
        <ellipse cx={x} cy={50} rx={14} ry={18} fill="#ecd8a8"/>
        <circle cx={x} cy={34} r={4} fill={GOLD}/>
      </g>
    ))}
    {[130,170,200,230,260].map((x,i)=>(
      <rect key={i} x={x} y={100} width={16} height={26} rx={8} fill="rgba(0,0,0,.18)"/>
    ))}
    <rect x="185" y="118" width="30" height="42" rx="15" fill="rgba(0,0,0,.15)"/>
    {/* green trees */}
    {[20,55,325,360].map((x,i)=>(
      <g key={i}><rect x={x-3} y={90} width={6} height={70} fill="#5a7a40"/>
      <ellipse cx={x} cy={88} rx={20} ry={28} fill="#6a9a50"/></g>
    ))}
    <rect y="140" width="400" height="20" fill="#7ab870" opacity=".6"/>
    <text x="200" y="156" textAnchor="middle" fill="rgba(255,255,255,.7)" fontSize="11" fontFamily="'Lato',sans-serif" letterSpacing="1">HOLLYWOOD GURUDWARA · PUNE</text>
  </svg>
);

const EVENTS = [
  {
    title:"Samapti Sri Akhand Path Sahib Ji",
    day:"THURS", date:"04", month:"June", year:"2026",
    times:["12:00 PM – 1:30 PM","(Followed by Preeti Bhoj)"],
    venue:"Gurudwara Sri Guru Tegh Bahadur Langar Sahib, Chh. Sambhajinagar, A'bad",
    mapsUrl:"https://maps.google.com",
    illustration: AkhandPathIllus,
    venuePhoto: VenueGurudwara,
  },
  {
    title:"Sangeet Night",
    day:"TUES", date:"09", month:"June", year:"2026",
    times:["8:30 PM Onwards","(Followed by Cocktail & Dinner)"],
    venue:"The Imperial Hall, Corinthians Club, Pune",
    mapsUrl:"https://maps.google.com",
    illustration: SangeetIllus,
    venuePhoto: VenueCorinthians,
  },
  {
    title:"Anand Karaj",
    day:"WED", date:"10", month:"June", year:"2026",
    times:["Baraat Swagat : 12:00 PM","Phere : Taaron Ki Chhaon Mein • 1:00 PM","(Followed by Lunch)"],
    venue:"Gurudwara Guru Nanak Darbar Camp, Pune\n(Hollywood Gurudwara)",
    mapsUrl:"https://maps.google.com",
    illustration: AnandKarajIllus,
    venuePhoto: VenueHollywood,
  },
];

/* ══════════════════════════════════════════════════════
   DIVIDER
══════════════════════════════════════════════════════ */
function Divider() {
  return (
    <div style={{display:"flex",alignItems:"center",gap:12,padding:"4px 28px",margin:"0 20px"}}>
      <div style={{flex:1,height:1,background:"#e0e0e0"}}/>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   RSVP FORM
══════════════════════════════════════════════════════ */
function RSVPSection() {
  const [form, setForm] = useState({
    name:"", phone:"", attending:"", days:"", guests:"1", kids:"0", notes:"",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const inputStyle = {
    width:"100%", padding:"11px 14px",
    border:"1px solid #e0e0e0",
    borderRadius:8, fontSize:14,
    background:"#fafafa", outline:"none",
    color:TEXT, marginTop:6,
    fontFamily:"'Lato',sans-serif",
    transition:"border .2s",
  };
  const labelStyle = {
    ...serif, fontSize:14, color:TEXT, display:"block", marginTop:18,
  };

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div style={{
        background:CREAM, padding:"60px 28px",
        textAlign:"center",
        borderTop:`3px solid ${GREEN}`,
      }}>
        <div style={{fontSize:48, marginBottom:12}}>🎉</div>
        <h3 style={{...script, fontSize:44, color:GREEN, marginBottom:8}}>Thank You!</h3>
        <p style={{...serif, fontSize:15, color:MUTED, lineHeight:1.8}}>
          We've received your RSVP.<br/>
          We can't wait to celebrate with you!
        </p>
        <p style={{...script, fontSize:28, color:RED, marginTop:16}}>#NeeSHKwalaLove</p>
      </div>
    );
  }

  return (
    <div style={{
      background:CREAM,
      padding:"48px 28px 60px",
      borderTop:`3px solid ${RED}`,
    }}>
      <h2 style={{...script, fontSize:52, color:TEXT, textAlign:"center", lineHeight:1}}>
        RSVP Kindly
      </h2>
      <div style={{width:50,height:1.5,background:RED,margin:"10px auto 20px"}}/>
      <p style={{...serif, fontSize:14, color:MUTED, textAlign:"center", lineHeight:1.7, marginBottom:24}}>
        We eagerly await your confirmation<br/>to celebrate our union.
      </p>

      <form onSubmit={handleSubmit} style={{maxWidth:400,margin:"0 auto"}}>
        <label style={labelStyle}>Your Full Name <span style={{color:RED}}>*</span></label>
        <input required style={inputStyle} value={form.name}
          onChange={e=>set("name",e.target.value)} placeholder="Enter your full name"/>

        <label style={labelStyle}>Phone Number <span style={{color:RED}}>*</span></label>
        <input required type="tel" style={inputStyle} value={form.phone}
          onChange={e=>set("phone",e.target.value)} placeholder="+91 00000 00000"/>

        <label style={labelStyle}>Will you be attending? <span style={{color:RED}}>*</span></label>
        <select required style={{...inputStyle}} value={form.attending}
          onChange={e=>set("attending",e.target.value)}>
          <option value="">Please Select</option>
          <option value="yes">Yes, I'll be there!</option>
          <option value="no">Unfortunately, no</option>
          <option value="maybe">Maybe</option>
        </select>

        <label style={labelStyle}>Which day(s) will you attend?</label>
        <select style={{...inputStyle}} value={form.days}
          onChange={e=>set("days",e.target.value)}>
          <option value="">Please Select</option>
          <option value="day1">Day 1 – Akhand Path (4 June)</option>
          <option value="day2">Day 2 – Sangeet (9 June)</option>
          <option value="day3">Day 3 – Anand Karaj (10 June)</option>
          <option value="all">All Days</option>
        </select>

        <label style={labelStyle}>Number of Guests (including yourself) <span style={{color:RED}}>*</span></label>
        <input required type="number" min="1" max="20" style={inputStyle} value={form.guests}
          onChange={e=>set("guests",e.target.value)}/>

        <label style={labelStyle}>Number of Kids Below 10</label>
        <input type="number" min="0" max="10" style={inputStyle} value={form.kids}
          onChange={e=>set("kids",e.target.value)}/>

        <label style={labelStyle}>Any Special Notes</label>
        <textarea rows={3} style={{...inputStyle, resize:"vertical"}} value={form.notes}
          onChange={e=>set("notes",e.target.value)} placeholder="Dietary requirements, etc."/>

        <button type="submit" style={{
          width:"100%", marginTop:28,
          background:RED, color:"#fff",
          border:"none", borderRadius:999,
          padding:"14px 0", fontSize:15,
          ...playfair, letterSpacing:2,
          cursor:"pointer",
          boxShadow:`0 4px 20px ${RED}55`,
          transition:"opacity .2s",
        }}>
          CONFIRM RSVP
        </button>
      </form>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════ */
function Footer() {
  return (
    <div style={{
      background:RED, color:"rgba(255,255,255,.85)",
      textAlign:"center", padding:"32px 24px 40px",
    }}>
      <p style={{...script, fontSize:38, color:"#fff"}}>Kawalpreet &amp; Avneesh</p>
      <p style={{...serif, fontSize:12, letterSpacing:2, marginTop:4, opacity:.7}}>WEDNESDAY · 10 JUNE 2026</p>
      <div style={{width:40,height:1,background:"rgba(255,255,255,.3)",margin:"12px auto"}}/>
      <p style={{...script, fontSize:22, color:GOLDF, marginBottom:4}}>#NeeSHKwalaLove</p>
      <p style={{fontSize:11, opacity:.5, marginTop:12, letterSpacing:1}}>
        WITH LOVE FROM THE MUCHAL FAMILY
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   APP ROOT
══════════════════════════════════════════════════════ */
export default function App() {
  const [revealed, setRevealed] = useState(false);
  const [showCard, setShowCard] = useState(false);

  function handleReveal() {
    setShowCard(true);
    setTimeout(() => setRevealed(true), 1400);
  }

  return (
    <div style={{maxWidth:480, margin:"0 auto", position:"relative", minHeight:"100vh"}}>
      {/* envelope overlay */}
      {!revealed && (
        <EnvelopeCover onReveal={handleReveal}/>
      )}

      {/* white inner card — briefly shows between envelope and main site */}
      {showCard && !revealed && (
        <div style={{
          position:"fixed",inset:0,zIndex:40,
          background:"#fff",
          display:"flex",flexDirection:"column",
          alignItems:"center",justifyContent:"center",
          animation:"fadeIn .4s ease",
          maxWidth:480,margin:"0 auto",
        }}>
          <InnerCard/>
        </div>
      )}

      {/* main scrollable content */}
      {revealed && (
        <div style={{animation:"fadeIn .6s ease"}}>
          <InnerCard/>
          <HeroSection/>
          <Gallery/>
          <CelebrationHeader/>
          <EventCard dayNum={1} event={EVENTS[0]}/>
          <Divider/>
          <EventCard dayNum={2} event={EVENTS[1]}/>
          <Divider/>
          <EventCard dayNum={3} event={EVENTS[2]}/>
          <Divider/>
          <RSVPSection/>
          <Footer/>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }
        input:focus, select:focus, textarea:focus {
          border-color: #c0392b !important;
          box-shadow: 0 0 0 3px rgba(192,57,43,.1);
        }
      `}</style>
    </div>
  );
}
