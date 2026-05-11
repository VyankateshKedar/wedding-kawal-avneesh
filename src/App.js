import { useState, useEffect, useRef, useCallback } from "react";

/* ─── FONTS & PALETTE ─── */
const GV = "'Great Vibes', cursive";
const PD = "'Playfair Display', serif";
const CG = "'Cormorant Garamond', serif";
const LT = "'Lato', sans-serif";
const RED   = "#b5271b";
const REDD  = "#8b1a10";
const GOLD  = "#c9a227";
const GRN   = "#2d5016";
const MUTED = "#666";

/* ════════════════════════════════════════════════════
   1. ENVELOPE COVER
════════════════════════════════════════════════════ */
function EnvelopeCover({ onOpen }) {
  const [state, setState] = useState("idle"); // idle | opening | done

  const tap = () => {
    if (state !== "idle") return;
    setState("opening");
    setTimeout(() => { onOpen(); }, 900);
  };

  return (
    <div onClick={tap} style={{
      position:"fixed", inset:0, zIndex:100,
      cursor:"pointer", userSelect:"none",
      perspective:1200,
      background:"#fff",
    }}>
      {/* ── white header strip ── */}
      <div style={{
        position:"absolute", top:0, left:0, right:0,
        background:"#fff",
        borderBottom:`3px solid ${RED}`,
        padding:"10px 16px 8px",
        zIndex:10, fontSize:12, fontFamily:CG,
        color:"#333", lineHeight:1.6,
      }}>
        With love, the Muchal family invites you to celebrate<br/>
        the wedding of <strong>Kawalpreet &amp; Avneesh</strong>
      </div>

      {/* ── envelope body ── */}
      <div style={{
        position:"absolute", top:42, left:0, right:0, bottom:0,
        background:RED,
        overflow:"hidden",
      }}>
        {/* dense lily-of-valley gold foil SVG */}
        <svg style={{position:"absolute",inset:0,width:"100%",height:"100%"}}
          viewBox="0 0 480 820" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="glow"><feGaussianBlur stdDeviation="1" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          {/* ── top scallop border ── */}
          {Array.from({length:17}).map((_,i)=>(
            <circle key={`ts${i}`} cx={14+i*28} cy={14} r={14}
              fill="none" stroke="#d4af37" strokeWidth="1.2" opacity=".7"/>
          ))}
          {/* ── bottom scallop ── */}
          {Array.from({length:17}).map((_,i)=>(
            <circle key={`bs${i}`} cx={14+i*28} cy={806} r={14}
              fill="none" stroke="#d4af37" strokeWidth="1.2" opacity=".7"/>
          ))}
          {/* ── left scallop ── */}
          {Array.from({length:30}).map((_,i)=>(
            <circle key={`ls${i}`} cx={14} cy={14+i*28} r={14}
              fill="none" stroke="#d4af37" strokeWidth="1.2" opacity=".7"/>
          ))}
          {/* ── right scallop ── */}
          {Array.from({length:30}).map((_,i)=>(
            <circle key={`rs${i}`} cx={466} cy={14+i*28} r={14}
              fill="none" stroke="#d4af37" strokeWidth="1.2" opacity=".7"/>
          ))}
          {/* ── lily stems across full surface ── */}
          {[
            [30,0],[80,20],[130,0],[180,30],[230,0],[280,20],[330,0],[380,30],[440,0],
            [55,80],[110,60],[165,90],[220,70],[275,90],[330,60],[390,80],[450,60],
            [30,200],[90,180],[150,210],[210,190],[270,210],[330,185],[400,200],[455,180],
            [40,360],[100,340],[160,370],[220,350],[280,370],[340,345],[410,360],[460,340],
            [30,500],[90,480],[150,510],[210,490],[280,510],[340,485],[410,500],[455,480],
            [50,640],[110,620],[170,650],[230,630],[290,650],[350,625],[420,640],[465,620],
          ].map(([x,y],si)=>{
            const flip = si%3===0?1:-1;
            return (
              <g key={`stem${si}`} transform={`translate(${x},${y})`} filter="url(#glow)">
                <path d={`M0,0 C${flip*12},60 ${-flip*8},130 ${flip*6},200`}
                  fill="none" stroke="#c9a227" strokeWidth="1.2" opacity=".65"/>
                {[30,60,95,130,165].map((cy,j)=>{
                  const cx = flip*(4+j*2.5);
                  const rot = flip*(20+j*8);
                  return (
                    <g key={j} transform={`translate(${cx},${cy}) rotate(${rot})`}>
                      <ellipse cx={0} cy={0} rx={4} ry={8}
                        fill="none" stroke="#c9a227" strokeWidth="1" opacity=".6"/>
                      <ellipse cx={flip*3} cy={-6} rx={2} ry={3}
                        fill="#c9a227" opacity=".5"/>
                      <circle cx={0} cy={8} r={2.5}
                        fill="#c9a227" opacity=".55"/>
                    </g>
                  );
                })}
              </g>
            );
          })}
          {/* ── decorative corner arches ── */}
          {[
            [50,50,0],[430,50,0],[50,770,180],[430,770,180]
          ].map(([cx,cy,rot],i)=>(
            <g key={`arch${i}`} transform={`translate(${cx},${cy}) rotate(${rot})`}>
              {[0,15,30].map(r=>(
                <path key={r} d={`M${-30+r},0 Q0,${-50+r*2} ${30-r},0`}
                  fill="none" stroke="#c9a227" strokeWidth="1" opacity={.5-.1*r/15}/>
              ))}
              {[-18,-9,0,9,18].map((dx,fi)=>(
                <g key={fi}>
                  <ellipse cx={dx} cy={-38+Math.abs(dx)*0.4} rx={3} ry={5}
                    fill="#c9a227" opacity=".5" transform={`rotate(${dx*2} ${dx} ${-38+Math.abs(dx)*0.4})`}/>
                </g>
              ))}
            </g>
          ))}
        </svg>

        {/* ── left flap ── */}
        <div style={{
          position:"absolute", top:0, left:0, bottom:0, width:"50%",
          background:RED,
          transformOrigin:"left center",
          transform: state==="opening" ? "rotateY(-100deg)" : "rotateY(0deg)",
          transition:"transform 0.85s cubic-bezier(.77,0,.18,1)",
          zIndex:5,
          overflow:"hidden",
        }}>
          <svg style={{position:"absolute",inset:0,width:"100%",height:"100%"}}
            viewBox="0 0 240 820" preserveAspectRatio="xMidYMid slice">
            {[20,70,140,220,320,430,560,670].map((y,i)=>(
              <g key={i} transform={`translate(${60+i*20},${y})`}>
                <path d={`M0,0 C${i%2===0?-10:10},50 ${i%2===0?8:-8},100 ${i%2===0?-6:6},150`}
                  fill="none" stroke="#c9a227" strokeWidth="1.1" opacity=".55"/>
                {[0,1,2,3].map(j=>(
                  <ellipse key={j} cx={i%2===0?(-3+j*4):(3-j*4)} cy={30+j*38}
                    rx={3.5} ry={7} fill="none" stroke="#c9a227" strokeWidth=".9" opacity=".5"
                    transform={`rotate(${i%2===0?(15+j*10):(-15-j*10)} ${i%2===0?(-3+j*4):(3-j*4)} ${30+j*38})`}/>
                ))}
              </g>
            ))}
            <line x1="240" y1="0" x2="240" y2="820" stroke="#d4af37" strokeWidth="2"/>
          </svg>
        </div>

        {/* ── right flap ── */}
        <div style={{
          position:"absolute", top:0, right:0, bottom:0, width:"50%",
          background:RED,
          transformOrigin:"right center",
          transform: state==="opening" ? "rotateY(100deg)" : "rotateY(0deg)",
          transition:"transform 0.85s cubic-bezier(.77,0,.18,1)",
          zIndex:5,
          overflow:"hidden",
        }}>
          <svg style={{position:"absolute",inset:0,width:"100%",height:"100%"}}
            viewBox="0 0 240 820" preserveAspectRatio="xMidYMid slice">
            {[40,110,200,310,420,540,640,750].map((y,i)=>(
              <g key={i} transform={`translate(${180-i*15},${y})`}>
                <path d={`M0,0 C${i%2===0?10:-10},55 ${i%2===0?-8:8},110 ${i%2===0?6:-6},160`}
                  fill="none" stroke="#c9a227" strokeWidth="1.1" opacity=".55"/>
                {[0,1,2,3].map(j=>(
                  <ellipse key={j} cx={i%2===0?(3-j*4):(-3+j*4)} cy={32+j*40}
                    rx={3.5} ry={7} fill="none" stroke="#c9a227" strokeWidth=".9" opacity=".5"
                    transform={`rotate(${i%2===0?(-15-j*10):(15+j*10)} ${i%2===0?(3-j*4):(-3+j*4)} ${32+j*40})`}/>
                ))}
              </g>
            ))}
            <line x1="0" y1="0" x2="0" y2="820" stroke="#d4af37" strokeWidth="2"/>
          </svg>
        </div>

        {/* ── wax seal + tap to reveal ── */}
        <div style={{
          position:"absolute", top:"28%", left:"50%",
          transform:"translateX(-50%)",
          zIndex:4, textAlign:"center",
          opacity: state==="opening" ? 0 : 1,
          transition:"opacity 0.3s",
        }}>
          {/* seal */}
          <div style={{position:"relative",width:140,height:140,margin:"0 auto 16px"}}>
            <svg viewBox="0 0 140 140" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
              {/* outer notched rim */}
              <circle cx="70" cy="70" r="67" fill={REDD}/>
              {Array.from({length:32}).map((_,i)=>{
                const a=i*11.25*Math.PI/180;
                return <line key={i}
                  x1={70+63*Math.cos(a)} y1={70+63*Math.sin(a)}
                  x2={70+56*Math.cos(a)} y2={70+56*Math.sin(a)}
                  stroke="#d4af37" strokeWidth="2"/>;
              })}
              <circle cx="70" cy="70" r="56" fill={REDD}/>
              <circle cx="70" cy="70" r="50" fill="none" stroke="#d4af37" strokeWidth="1.2"/>
              <circle cx="70" cy="70" r="44" fill="none" stroke="#d4af37" strokeWidth=".5" opacity=".5"/>
              {/* radial grooves */}
              {Array.from({length:20}).map((_,i)=>{
                const a=i*18*Math.PI/180;
                return <line key={i} x1={70+44*Math.cos(a)} y1={70+44*Math.sin(a)}
                  x2={70+24*Math.cos(a)} y2={70+24*Math.sin(a)}
                  stroke="#d4af37" strokeWidth=".4" opacity=".25"/>;
              })}
              {/* subtle highlight */}
              <ellipse cx="62" cy="58" rx="18" ry="12" fill="white" opacity=".05"
                transform="rotate(-25 62 58)"/>
            </svg>
            <div style={{
              position:"absolute",inset:0,
              display:"flex",alignItems:"center",justifyContent:"center",
            }}>
              <span style={{
                fontFamily:GV, color:"#f5d16a", fontSize:44, lineHeight:1,
                textShadow:`0 0 16px ${GOLD}`,
              }}>K&A</span>
            </div>
          </div>

          {/* Tap to Reveal */}
          <div style={{
            display:"flex", alignItems:"center", gap:10, justifyContent:"center", marginBottom:20,
          }}>
            <div style={{width:30,height:1,background:"rgba(255,255,255,.4)"}}/>
            <span style={{
              fontFamily:CG, color:"rgba(255,255,255,.8)",
              fontSize:12.5, letterSpacing:3, fontStyle:"italic",
            }}>Tap to Reveal</span>
            <div style={{width:30,height:1,background:"rgba(255,255,255,.4)"}}/>
          </div>
        </div>

        {/* ── Wedding Day bottom strip ── */}
        <div style={{
          position:"absolute", bottom:0, left:0, right:0,
          background:"#fff",
          padding:"18px 0 16px",
          textAlign:"center",
          zIndex:4,
          borderTop:`3px solid ${RED}`,
        }}>
          <span style={{fontFamily:GV,color:REDD,fontSize:46,lineHeight:1}}>Wedding Day</span>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   2. INNER CARD (shown briefly after envelope opens)
════════════════════════════════════════════════════ */
function InnerCard() {
  return (
    <div style={{
      width:"100%", minHeight:"92vh",
      background:"#fff",
      border:`8px solid ${RED}`,
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      padding:"48px 28px 40px", gap:10,
      position:"relative",
    }}>
      {/* small family text */}
      <p style={{
        fontFamily:CG, fontSize:12, color:MUTED,
        letterSpacing:.5, textAlign:"center", lineHeight:1.8, marginBottom:6,
      }}>
        With love, the Muchal family invites you<br/>
        to celebrate the wedding of<br/>
        <strong style={{color:"#333"}}>Kawalpreet &amp; Avneesh</strong>
      </p>
      <div style={{width:50,height:2,background:RED,margin:"4px 0"}}/>

      {/* Names */}
      <h1 style={{
        fontFamily:GV, fontSize:66, color:"#1a1a1a",
        lineHeight:1, textAlign:"center", marginTop:6,
      }}>
        Kawalpreet<br/>
        <span style={{fontSize:52}}>&amp;</span><br/>
        Avneesh
      </h1>

      <p style={{
        fontFamily:PD, fontSize:15, color:MUTED,
        letterSpacing:2.5, marginTop:8,
      }}>2026 · 06 · 10</p>

      {/* Wedding Day script */}
      <div style={{marginTop:10, textAlign:"center"}}>
        <span style={{fontFamily:GV,color:REDD,fontSize:40}}>Wedding Day</span>
      </div>

      {/* bottom watermark */}
      <p style={{
        position:"absolute",bottom:16,left:20,
        fontFamily:LT,fontSize:9,color:"#ccc",letterSpacing:1.5,
      }}>
        #NeeSHKwalaLove
      </p>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   3. COUNTDOWN HOOK
════════════════════════════════════════════════════ */
const WDATE = new Date("2026-06-10T12:00:00");
function useCountdown() {
  const calc = () => {
    const ms = WDATE - Date.now();
    if (ms <= 0) return { d:0,h:0,m:0,s:0 };
    return {
      d: Math.floor(ms/86400000),
      h: Math.floor(ms%86400000/3600000),
      m: Math.floor(ms%3600000/60000),
      s: Math.floor(ms%60000/1000),
    };
  };
  const [t,setT]=useState(calc);
  useEffect(()=>{const id=setInterval(()=>setT(calc()),1000);return()=>clearInterval(id);},[]);
  return t;
}

/* ════════════════════════════════════════════════════
   4. HERO SECTION
════════════════════════════════════════════════════ */
function Hero() {
  const {d,h,m,s} = useCountdown();
  const pad = n => String(n).padStart(2,"0");

  return (
    <div>
      {/* ── rose photo strip ── */}
      <div style={{
        width:"100%", height:68, overflow:"hidden", lineHeight:0,
        background:"linear-gradient(90deg,#f8d7da,#f5c2cb,#eda0b0,#f5c2cb,#f8d7da)",
        display:"flex", alignItems:"center",
        flexWrap:"wrap", padding:"0 0",
        fontSize:34, letterSpacing:-2,
      }}>
        {Array.from({length:18}).map((_,i)=>(
          <span key={i} style={{display:"inline-block",filter:"saturate(1.15)"}}>
            {["🌹","🌸","🌺","🌼"][i%4]}
          </span>
        ))}
      </div>

      {/* ── background ── */}
      <div style={{position:"relative",overflow:"hidden",minHeight:"94vh"}}>
        {/* Sky-garden background */}
        <div style={{
          position:"absolute",inset:0,
          background:"linear-gradient(180deg, #a8c5c2 0%, #b4ceca 30%, #c0d8d4 55%, #8fb8a8 80%, #6a9e7e 100%)",
        }}/>

        {/* Mughal palace background SVG */}
        <svg style={{position:"absolute",bottom:0,left:0,width:"100%",height:"65%",opacity:.6}}
          viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice">
          {/* garden grass */}
          <rect y="240" width="480" height="80" fill="#5a8f60"/>
          <rect y="260" width="480" height="60" fill="#4e7d54"/>
          {/* garden path */}
          <ellipse cx="240" cy="295" rx="80" ry="18" fill="#7aaa7a" opacity=".5"/>
          {/* topiary left */}
          {[20,60].map((x,i)=>(
            <g key={i}>
              <rect x={x} y={215} width={26} height={25} fill="#3d6e3d" rx={2}/>
              <ellipse cx={x+13} cy={214} rx={20} ry={24} fill="#4a8a4a"/>
              <ellipse cx={x+13} cy={204} rx={13} ry={16} fill="#5aa05a"/>
              <circle cx={x+13} cy={197} r={7} fill="#6ab56a"/>
            </g>
          ))}
          {/* topiary right */}
          {[394,432].map((x,i)=>(
            <g key={i}>
              <rect x={x} y={215} width={26} height={25} fill="#3d6e3d" rx={2}/>
              <ellipse cx={x+13} cy={214} rx={20} ry={24} fill="#4a8a4a"/>
              <ellipse cx={x+13} cy={204} rx={13} ry={16} fill="#5aa05a"/>
              <circle cx={x+13} cy={197} r={7} fill="#6ab56a"/>
            </g>
          ))}
          {/* CENTRAL PALACE */}
          <rect x={130} y={80} width={220} height={185} fill="#ddd0b8" opacity=".95"/>
          {/* main dome */}
          <ellipse cx={240} cy={80} rx={72} ry={58} fill="#cfc0a0"/>
          <ellipse cx={240} cy={80} rx={56} ry={44} fill="#ddd0b8"/>
          <ellipse cx={240} cy={80} rx={40} ry={32} fill="#e8dbc5"/>
          <line x1={240} y1={22} x2={240} y2={40} stroke="#c9a227" strokeWidth="3.5"/>
          <circle cx={240} cy={20} r={8} fill="#c9a227"/>
          <circle cx={240} cy={20} r={4} fill="#f5d16a"/>
          {/* side minarets */}
          {[140,340].map((x,i)=>(
            <g key={i}>
              <rect x={x-10} y={105} width={20} height={135} fill="#cfc0a0"/>
              <ellipse cx={x} cy={105} rx={14} ry={20} fill="#ddd0b8"/>
              <ellipse cx={x} cy={105} rx={8} ry={12} fill="#e8dbc5"/>
              <line x1={x} y1={85} x2={x} y2={96} stroke="#c9a227" strokeWidth="2"/>
              <circle cx={x} cy={83} r={5} fill="#c9a227"/>
            </g>
          ))}
          {/* arched windows row */}
          {[160,205,240,275,310].map((x,i)=>(
            <g key={i}>
              <rect x={x-9} y={145} width={18} height={30} rx={9} fill="rgba(0,0,0,.22)"/>
              <path d={`M${x-9},154 Q${x},138 ${x+9},154`} fill="rgba(0,0,0,.18)"/>
            </g>
          ))}
          {/* grand entrance arch */}
          <rect x={222} y={210} width={36} height={55} rx={18} fill="rgba(0,0,0,.2)"/>
          {/* decorative arch bands */}
          {[170,200,240,280,310].map((x,i)=>(
            <path key={i} d={`M${x-18},145 Q${x},120 ${x+18},145`}
              fill="none" stroke="#c9a227" strokeWidth="1.2" opacity=".5"/>
          ))}
          {/* ground level lattice */}
          <rect x={130} y={245} width={220} height={20} fill="#c9baa0" opacity=".7"/>
          {Array.from({length:11}).map((_,i)=>(
            <rect key={i} x={138+i*20} y={247} width={10} height={16}
              rx={5} fill="rgba(0,0,0,.15)"/>
          ))}
          {/* reflecting pool */}
          <ellipse cx={240} cy={278} rx={100} ry={14} fill="#7ab8cc" opacity=".55"/>
          {/* pool reflection shimmer */}
          {[190,210,230,250,270,295].map((x,i)=>(
            <line key={i} x1={x} y1={274} x2={x+4} y2={282}
              stroke="white" strokeWidth=".8" opacity=".4"/>
          ))}
          {/* couple silhouettes at entrance */}
          <g transform="translate(218,210)">
            <circle cx={8} cy={3} r={7} fill="#5a3010"/>
            <rect x={2} y={10} width={12} height={30} fill="#7a4820" rx={2}/>
            <rect x={1} y={40} width={5} height={18} fill="#6a3810"/>
            <rect x={8} y={40} width={5} height={18} fill="#6a3810"/>
          </g>
          <g transform="translate(236,213)">
            <circle cx={8} cy={3} r={6} fill="#2a1010"/>
            <path d="M0,9 Q8,13 16,9 L18,38 Q8,42 -2,38Z" fill="#9b4070" opacity=".9"/>
            <ellipse cx={8} cy={40} rx={12} ry={5} fill="#7a3058" opacity=".6"/>
          </g>
          {/* peacock right */}
          <g transform="translate(380,200)">
            <ellipse cx={10} cy={8} rx={7} ry={9} fill="#1a6060"/>
            <circle cx={10} cy={1} r={3.5} fill="#0d4a4a"/>
            <line x1={10} y1={4} x2={10} y2={1} stroke="#1a6060" strokeWidth="1"/>
            {[0,25,335,50,310].map((a,i)=>(
              <g key={i} transform={`rotate(${a} 10 26)`}>
                <line x1={10} y1={17} x2={10} y2={38} stroke="#1a6060" strokeWidth="1.2"/>
                <ellipse cx={10} cy={41} rx={5} ry={7} fill="#0d4a4a" opacity=".8"/>
                <circle cx={10} cy={39} r={2.5} fill="#c9a227" opacity=".75"/>
              </g>
            ))}
          </g>
          {/* small flowers on ground */}
          {[80,110,145,330,370,400].map((x,i)=>(
            <circle key={i} cx={x} cy={252} r={4}
              fill={["#ff8a80","#f48fb1","#ffcc02","#80cbc4"][i%4]} opacity=".8"/>
          ))}
        </svg>

        {/* ── glass card ── */}
        <div style={{
          position:"relative", zIndex:3,
          margin:"28px 16px 0",
          background:"rgba(255,255,255,.18)",
          backdropFilter:"blur(14px)",
          WebkitBackdropFilter:"blur(14px)",
          borderRadius:18,
          border:"1px solid rgba(255,255,255,.45)",
          boxShadow:"0 10px 40px rgba(0,0,0,.14), inset 0 1px 0 rgba(255,255,255,.3)",
          padding:"32px 20px 24px",
          textAlign:"center",
        }}>
          {/* couple names */}
          <h1 style={{
            fontFamily:GV, color:"#fff",
            fontSize:68, lineHeight:.95,
            textShadow:"0 3px 14px rgba(0,0,0,.2)",
            marginBottom:2,
          }}>
            Kawalpreet<br/>
            <span style={{fontSize:54,lineHeight:1}}>&amp;</span><br/>
            Avneesh
          </h1>

          {/* quote */}
          <p style={{
            fontFamily:CG, color:"rgba(255,255,255,.92)",
            fontSize:14.5, fontStyle:"italic",
            lineHeight:1.6, marginTop:16,
          }}>
            "Together, we begin our forever."
          </p>

          {/* date */}
          <p style={{
            fontFamily:PD, color:"rgba(255,255,255,.88)",
            fontSize:13.5, letterSpacing:1, marginTop:8,
          }}>
            Wednesday, 10th June 2026
          </p>

          {/* countdown */}
          <div style={{
            display:"grid", gridTemplateColumns:"1fr 1fr",
            gap:"12px 24px", marginTop:22,
          }}>
            {[{v:pad(d),l:"Days"},{v:pad(h),l:"Hours"},{v:pad(m),l:"Minutes"},{v:pad(s),l:"Seconds"}].map(({v,l})=>(
              <div key={l}>
                <div style={{
                  fontFamily:PD, fontSize:48, fontWeight:700,
                  color:GRN, lineHeight:1,
                  textShadow:"0 2px 8px rgba(0,0,0,.12)",
                }}>{v}</div>
                <div style={{
                  fontFamily:LT, fontSize:10, letterSpacing:2.5,
                  color:"rgba(255,255,255,.85)", fontWeight:300,
                  marginTop:-2, textTransform:"uppercase",
                }}>{l}</div>
              </div>
            ))}
          </div>

          {/* scroll cta */}
          <a href="#moments" style={{
            display:"inline-flex",flexDirection:"column",alignItems:"center",
            gap:2,marginTop:20,color:"rgba(255,255,255,.75)",
            textDecoration:"none",fontFamily:LT,fontSize:11,letterSpacing:2,
          }}>
            <span>Scroll</span>
            <span style={{fontSize:20,animation:"bounce 1.8s ease-in-out infinite"}}>↓</span>
          </a>
        </div>
        <div style={{height:260}}/>
      </div>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(7px)}}`}</style>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   5. GALLERY
════════════════════════════════════════════════════ */
const SLIDES = [
  {
    caption:"A Moment in Our Story",
    bg: (
      <svg viewBox="0 0 400 280" style={{width:"100%",height:"100%",display:"block"}}>
        <defs>
          <linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5bb8f0"/><stop offset="100%" stopColor="#38a0d8"/>
          </linearGradient>
          <linearGradient id="s1stone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4956a"/><stop offset="100%" stopColor="#b87848"/>
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#s1sky)"/>
        {/* ground */}
        <rect y="218" width="400" height="62" fill="#8cb878"/>
        <rect y="234" width="400" height="46" fill="#78a85e"/>
        {/* gothic cathedral main */}
        <rect x="104" y="50" width="192" height="190" fill="url(#s1stone)"/>
        {/* rose window */}
        <circle cx="200" cy="88" r="28" fill="none" stroke="#b06840" strokeWidth="3"/>
        <circle cx="200" cy="88" r="18" fill="rgba(200,150,100,.25)"/>
        {[0,30,60,90,120,150].map(a=>(
          <line key={a} x1={200} y1={88}
            x2={200+26*Math.cos(a*Math.PI/180)} y2={88+26*Math.sin(a*Math.PI/180)}
            stroke="#b06840" strokeWidth="1.5"/>
        ))}
        {/* main arch */}
        <path d="M148,240 L148,148 Q200,108 252,148 L252,240Z" fill="rgba(0,0,0,.3)"/>
        {/* twin towers */}
        {[108,280].map((x,i)=>(
          <g key={i}>
            <rect x={x-14} y={28} width={28} height={210} fill="url(#s1stone)"/>
            <polygon points={`${x-14},28 ${x+14},28 ${x},0`} fill="#c07850"/>
            <circle cx={x} cy={-2} r={4} fill="#c9a227"/>
            {[60,100,148].map((y,j)=>(
              <rect key={j} x={x-7} y={y} width={14} height={22} rx={7}
                fill="rgba(100,180,255,.35)"/>
            ))}
          </g>
        ))}
        {/* trees */}
        {[35,68,310,348].map((x,i)=>(
          <g key={i}>
            <rect x={x-4} y={170} width={8} height={50} fill="#5a6a30"/>
            <ellipse cx={x} cy={168} rx={22} ry={28} fill="#6a8a40"/>
            <ellipse cx={x} cy={155} rx={15} ry={20} fill="#7aaa50"/>
          </g>
        ))}
        {/* flowers */}
        {[85,110,290,315,340].map((x,i)=>(
          <circle key={i} cx={x} cy={230} r={5}
            fill={["#ff6b9d","#ffb347","#ff6b6b","#a8e6cf","#ffd93d"][i]} opacity=".9"/>
        ))}
        {/* COUPLE */}
        <g transform="translate(172,188)">
          {/* groom */}
          <circle cx={12} cy={5} r={9} fill="#1e3a5f"/>
          <rect x={5} y={14} width={14} height={36} fill="#2c4a7c" rx={2}/>
          <rect x={4} y={50} width={6} height={20} fill="#1e3a5f"/>
          <rect x={13} y={50} width={6} height={20} fill="#1e3a5f"/>
        </g>
        <g transform="translate(196,192)">
          {/* bride */}
          <circle cx={10} cy={4} r={8} fill="#2c1810"/>
          <path d="M-2,12 Q10,17 22,12 L26,48 Q10,54 -6,48Z" fill="#fff" opacity=".92"/>
          <ellipse cx={10} cy={52} rx={18} ry={8} fill="#fff" opacity=".6"/>
          <rect x={4} y={48} width={5} height={22} fill="#e8e8e8"/>
          <rect x={11} y={48} width={5} height={22} fill="#e8e8e8"/>
        </g>
        {/* palm tree */}
        <g transform="translate(340,160)">
          <rect x={-4} y={0} width={8} height={60} fill="#8b5e3c"/>
          {[-50,-30,-10,10,30,50].map((a,i)=>(
            <path key={i} d={`M0,0 Q${Math.cos(a*Math.PI/180)*35},${-Math.abs(Math.sin(a*Math.PI/180))*30} ${Math.cos(a*Math.PI/180)*55},${-Math.abs(Math.sin(a*Math.PI/180))*20}`}
              fill="none" stroke="#4a7a2a" strokeWidth="3" strokeLinecap="round"/>
          ))}
        </g>
        {/* clouds */}
        {[[40,20,40],[120,12,50],[260,18,45],[360,10,38]].map(([x,y,w],i)=>(
          <ellipse key={i} cx={x} cy={y} rx={w} ry={14} fill="white" opacity=".75"/>
        ))}
      </svg>
    ),
  },
  {
    caption:"A moment captured in time, forever in our hearts",
    bg:(
      <svg viewBox="0 0 400 280" style={{width:"100%",height:"100%",display:"block"}}>
        <defs>
          <linearGradient id="s2bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff7c1e"/><stop offset="40%" stopColor="#ff9d44"/>
            <stop offset="75%" stopColor="#e05020"/><stop offset="100%" stopColor="#0d0d1a"/>
          </linearGradient>
          <radialGradient id="s2sun" cx="48%" cy="42%" r="18%">
            <stop offset="0%" stopColor="#ffe066"/><stop offset="100%" stopColor="#ff8c00" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#s2bg)"/>
        <rect width="400" height="280" fill="url(#s2sun)"/>
        {/* clouds */}
        {[[50,28,55],[130,18,65],[290,22,60],[370,30,50]].map(([x,y,w],i)=>(
          <ellipse key={i} cx={x} cy={y} rx={w} ry={16} fill="rgba(255,150,50,.4)"/>
        ))}
        {/* water */}
        <rect y="200" width="400" height="80" fill="#0d1a30"/>
        {/* water reflections */}
        {[60,120,180,240,300,360].map((x,i)=>(
          <path key={i} d={`M${x-20},210 Q${x},215 ${x+20},210`}
            fill="none" stroke="rgba(255,120,40,.3)" strokeWidth="1.5"/>
        ))}
        {/* HARBOUR BRIDGE */}
        <path d="M0,155 Q200,90 400,155" fill="none" stroke="#1a1a2e" strokeWidth="7"/>
        <path d="M0,158 Q200,93 400,158" fill="none" stroke="#222" strokeWidth="3"/>
        {/* bridge deck */}
        <line x1="0" y1="175" x2="400" y2="175" stroke="#1a1a2e" strokeWidth="6"/>
        {/* arch cables left */}
        {Array.from({length:10}).map((_,i)=>(
          <line key={i} x1={i*22} y1={175}
            x2={200+(-100+i*10)} y2={96+i*3}
            stroke="#222" strokeWidth="1.2" opacity=".7"/>
        ))}
        {/* arch cables right */}
        {Array.from({length:10}).map((_,i)=>(
          <line key={i} x1={400-i*22} y1={175}
            x2={200+(100-i*10)} y2={96+i*3}
            stroke="#222" strokeWidth="1.2" opacity=".7"/>
        ))}
        {/* bridge pillars */}
        {[0,400].map((x,i)=>(
          <rect key={i} x={x-5} y={90} width={10} height={90} fill="#1a1a2e"/>
        ))}
        {/* city silhouette */}
        {[30,60,90,50,80,40,55,320,350,380,340,360,330].map((h,i)=>(
          <rect key={i} x={10+i*10} y={175-h} width={9} height={h}
            fill="#0d0d1a"/>
        ))}
        {/* COUPLE SILHOUETTE */}
        <g transform="translate(168,138)">
          <circle cx={12} cy={4} r={9} fill="#050508"/>
          <rect x={5} y={13} width={14} height={34} fill="#050508" rx={2}/>
          <rect x={4} y={47} width={6} height={20} fill="#050508"/>
          <rect x={12} y={47} width={6} height={20} fill="#050508"/>
          <line x1={5} y1={18} x2={-5} y2={34} stroke="#050508" strokeWidth="5" strokeLinecap="round"/>
        </g>
        <g transform="translate(188,143)">
          <circle cx={10} cy={4} r={8} fill="#050508"/>
          <path d="M0,12 Q10,16 20,12 L23,46 Q10,52 -3,46Z" fill="#050508"/>
          <path d="M-3,46 Q10,60 23,46 Q30,72 10,82 Q-10,72 -3,46Z" fill="#050508"/>
          <line x1={20} y1={16} x2={32} y2={8} stroke="#050508" strokeWidth="5" strokeLinecap="round"/>
        </g>
        {/* stars */}
        {[[25,30],[75,18],[155,28],[320,22],[375,35],[250,15],[310,40],[180,10]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r={1.8} fill="white" opacity={.5+.06*i}/>
        ))}
      </svg>
    ),
  },
  {
    caption:"Bound by faith, together forever",
    bg:(
      <svg viewBox="0 0 400 280" style={{width:"100%",height:"100%",display:"block"}}>
        <defs>
          <linearGradient id="s3bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe0b2"/><stop offset="100%" stopColor="#ffb74d"/>
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#s3bg)"/>
        {/* gurudwara scene daylight */}
        <rect y="210" width="400" height="70" fill="#6aaa60"/>
        <rect x="100" y="60" width="200" height="170" fill="#f5ead5"/>
        {/* dome */}
        <ellipse cx="200" cy="60" rx="65" ry="52" fill="#e8d8b8"/>
        <ellipse cx="200" cy="60" rx="50" ry="40" fill="#f0e4c8"/>
        <ellipse cx="200" cy="60" rx="34" ry="27" fill="#f8f0d8"/>
        <line x1="200" y1="8" x2="200" y2="26" stroke="#c9a227" strokeWidth="4"/>
        <circle cx="200" cy="6" r="8" fill="#c9a227"/>
        <circle cx="200" cy="6" r="4" fill="#f5d16a"/>
        {/* nishan sahib */}
        <line x1="270" y1="25" x2="270" y2="145" stroke="#4a7a9a" strokeWidth="3.5"/>
        <path d="M258,30 L282,42 L270,33Z" fill="#4a7a9a"/>
        <circle cx="270" cy="24" r="6" fill="#c9a227"/>
        {/* side towers */}
        {[115,285].map((x,i)=>(
          <g key={i}>
            <rect x={x-13} y={85} width={26} height={98} fill="#e8d8b8"/>
            <ellipse cx={x} cy={85} rx={17} ry={21} fill="#f0e4c8"/>
            <line x1={x} y1={64} x2={x} y2={76} stroke="#c9a227" strokeWidth="2.5"/>
            <circle cx={x} cy={62} r={5} fill="#c9a227"/>
          </g>
        ))}
        {/* windows */}
        {[138,172,200,228,262].map((x,i)=>(
          <rect key={i} x={x-9} y={128} width={18} height={30} rx={9} fill="rgba(0,0,0,.2)"/>
        ))}
        <rect x="185" y="185" width="30" height="45" rx="15" fill="rgba(0,0,0,.18)"/>
        {/* arch decorations */}
        {[145,180,200,220,255].map((x,i)=>(
          <path key={i} d={`M${x-14},128 Q${x},110 ${x+14},128`}
            fill="none" stroke="#c9a227" strokeWidth="1.2" opacity=".55"/>
        ))}
        {/* Ardas couple */}
        <g transform="translate(156,192)">
          <circle cx={9} cy={3} r={7} fill="#7a2000"/>
          <path d="M2,10 Q9,14 16,10 L17,38 Q9,42 1,38Z" fill="#c0392b" opacity=".85"/>
        </g>
        <g transform="translate(180,193)">
          <circle cx={9} cy={3} r={7} fill="#3a2800"/>
          <rect x={2} y={10} width={14} height={28} fill="#6a4a10" rx={2}/>
        </g>
        {/* marigold garlands */}
        <path d="M100,60 Q200,32 300,60" fill="none" stroke="#f5a623" strokeWidth="4.5" opacity=".75"/>
        <path d="M100,68 Q200,40 300,68" fill="none" stroke="#ff8c00" strokeWidth="2" opacity=".5"/>
        {/* lotus pond */}
        <ellipse cx="200" cy="272" rx="120" ry="12" fill="#7ab8cc" opacity=".6"/>
        {[140,165,190,215,240,265].map((x,i)=>(
          <g key={i}>
            <ellipse cx={x} cy={271} rx={8} ry={5} fill="#e8a0c0" opacity=".8"/>
            <ellipse cx={x} cy={270} rx={5} ry={3} fill="#f0b8d0" opacity=".9"/>
          </g>
        ))}
        {/* ik onkar in gold */}
        <text x="200" y="50" textAnchor="middle" fill="#c9a227" fontSize="24" opacity=".6">ੴ</text>
        {/* trees */}
        {[28,55,330,360].map((x,i)=>(
          <g key={i}>
            <rect x={x-3} y={155} width={6} height={60} fill="#5a7a40"/>
            <ellipse cx={x} cy={152} rx={20} ry={26} fill="#6a9a50"/>
          </g>
        ))}
      </svg>
    ),
  },
  {
    caption:"Dancing into forever",
    bg:(
      <svg viewBox="0 0 400 280" style={{width:"100%",height:"100%",display:"block"}}>
        <defs>
          <radialGradient id="s4bg" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#2d0060"/><stop offset="100%" stopColor="#05000f"/>
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#s4bg)"/>
        {/* rose canopy */}
        <rect width="400" height="30" fill="#0a2a0a" opacity=".95"/>
        {Array.from({length:12}).map((_,i)=>(
          <g key={i} transform={`translate(${10+i*33},2)`}>
            <ellipse cx={6} cy={16} rx={6} ry={8} fill={i%2===0?"#b5271b":"#e74c3c"}/>
            <circle cx={6} cy={8} r={5} fill={i%2===0?"#c0392b":"#ff6b81"}/>
          </g>
        ))}
        {/* chandeliers */}
        {[70,200,330].map((x,i)=>(
          <g key={i}>
            <line x1={x} y1={0} x2={x} y2={30} stroke="#c9a227" strokeWidth="2"/>
            <ellipse cx={x} cy={38} rx={24} ry={10} fill="#c9a227" opacity=".7"/>
            {[-16,-8,0,8,16].map((dx,j)=>(
              <g key={j}>
                <line x1={x+dx} y1={38} x2={x+dx} y2={56+j*1.5}
                  stroke="#c9a227" strokeWidth=".8"/>
                <ellipse cx={x+dx} cy={58+j*1.5} rx={3.5} ry={5.5}
                  fill="#b8e4f0" opacity=".85"/>
                <circle cx={x+dx} cy={56+j*1.5} r={1.8} fill="white" opacity=".5"/>
              </g>
            ))}
          </g>
        ))}
        {/* beaded curtains */}
        {[50,80,110,140,170,200,230,260,290,320,350].map((x,i)=>(
          <line key={i} x1={x} y1={48} x2={x+5} y2={88}
            stroke="#c9a227" strokeWidth=".8" opacity=".5"/>
        ))}
        {/* gold arch frames */}
        {[70,200,330].map((x,i)=>(
          <path d={`M${x-60},280 Q${x},100 ${x+60},280`}
            fill="none" stroke="#c9a227" strokeWidth="1.5" opacity=".4"/>
        ))}
        {/* dance floor */}
        <rect y="220" width="400" height="60" fill="#080012"/>
        {Array.from({length:5}).map((_,r)=>Array.from({length:9}).map((_,c)=>(
          <rect key={`${r}${c}`} x={c*45} y={220+r*12} width={45} height={12}
            fill={(r+c)%2===0?"rgba(255,255,255,.04)":"rgba(0,0,0,.5)"}/>
        )))}
        {/* sparkles */}
        {[[30,70],[370,65],[55,120],[345,115],[100,160],[300,155],[160,80],[240,75]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r={1.5} fill="white" opacity={.4+.07*i}/>
        ))}
        {/* DANCING COUPLE */}
        <g transform="translate(150,120)">
          {/* groom */}
          <circle cx={14} cy={5} r={10} fill="#050508"/>
          <rect x={6} y={15} width={16} height={40} fill="#050508" rx={2}/>
          <rect x={5} y={55} width={7} height={24} fill="#050508"/>
          <rect x={14} y={55} width={7} height={24} fill="#050508"/>
          {/* bow tie */}
          <path d="M8,18 L14,22 L8,26Z" fill="white" opacity=".6"/>
          <path d="M20,18 L14,22 L20,26Z" fill="white" opacity=".6"/>
          {/* arm up */}
          <line x1={22} y1={22} x2={44} y2={6} stroke="#050508" strokeWidth="6" strokeLinecap="round"/>
          <circle cx={46} cy={5} r={5} fill="#050508"/>
        </g>
        <g transform="translate(192,126)">
          {/* bride lehenga */}
          <circle cx={10} cy={4} r={9} fill="#2c1a08"/>
          <path d="M-4,13 Q10,18 24,13 L28,56 Q10,64 -8,56Z"
            fill="#c9a227" opacity=".88"/>
          <path d="M-4,13 Q10,18 24,13 Q18,28 10,22 Q2,28 -4,13Z"
            fill="#f5d16a" opacity=".75"/>
          {/* skirt flow */}
          <path d="M-8,56 Q10,68 28,56 Q38,88 10,100 Q-18,88 -8,56Z"
            fill="#c9a227" opacity=".7"/>
          <rect x={4} y={56} width={6} height={30} fill="#a87e10"/>
          <rect x={11} y={56} width={6} height={30} fill="#a87e10"/>
        </g>
        {/* hashtag */}
        <text x="200" y="218" textAnchor="middle"
          fontFamily="'Great Vibes',cursive" fill="#c9a227" fontSize="18" opacity=".8">
          #NeeSHKwalaLove
        </text>
        {/* roses on sides */}
        {[5,10,380,390].map((x,i)=>(
          <g key={i}>
            {[70,110,150,190].map((y,j)=>(
              <circle key={j} cx={x} cy={y} r={8}
                fill={j%2===0?"#b5271b":"#e74c3c"} opacity=".85"/>
            ))}
          </g>
        ))}
      </svg>
    ),
  },
];

function Gallery() {
  const [idx,setIdx]=useState(0);
  const startX=useRef(null);
  const prev=()=>setIdx(i=>(i-1+SLIDES.length)%SLIDES.length);
  const next=()=>setIdx(i=>(i+1)%SLIDES.length);

  return (
    <div id="moments" style={{background:"#fff",padding:"52px 0 40px"}}>
      {/* heading */}
      <h2 style={{
        fontFamily:GV, fontSize:50, color:"#1a1a1a",
        textAlign:"center", marginBottom:10, lineHeight:1,
      }}>Our Beautiful Moments</h2>
      {/* green underline */}
      <div style={{
        width:80, height:2.5, background:GRN,
        margin:"0 auto 28px",
      }}/>

      {/* carousel */}
      <div style={{position:"relative",margin:"0 18px"}}>
        {/* progress indicator */}
        <div style={{
          display:"flex",alignItems:"center",gap:0,
          marginBottom:10,
        }}>
          <div style={{
            width:18,height:18,borderRadius:"50%",
            background:GRN,flexShrink:0,
          }}/>
          <div style={{flex:1,height:2,background:"#e0e0e0"}}/>
        </div>

        {/* slide */}
        <div
          style={{
            borderRadius:16,overflow:"hidden",
            boxShadow:"0 6px 28px rgba(0,0,0,.13)",
            height:264,position:"relative",
            border:"1px solid #f0f0f0",
            userSelect:"none",
          }}
          onTouchStart={e=>{startX.current=e.touches[0].clientX}}
          onTouchEnd={e=>{
            if(startX.current===null)return;
            if(startX.current-e.changedTouches[0].clientX>45)next();
            else if(e.changedTouches[0].clientX-startX.current>45)prev();
            startX.current=null;
          }}
        >
          {SLIDES[idx].bg}
          {/* peek of next */}
          <div style={{
            position:"absolute",top:0,right:-60,bottom:0,width:70,
            opacity:.45,pointerEvents:"none",overflow:"hidden",
            borderRadius:"0 16px 16px 0",
          }}>
            {SLIDES[(idx+1)%SLIDES.length].bg}
          </div>
        </div>

        {/* nav arrows */}
        {[{ch:"❮",fn:prev,side:"left"},{ch:"❯",fn:next,side:"right"}].map(({ch,fn,side})=>(
          <button key={side} onClick={fn} style={{
            position:"absolute",[side]:8,top:"50%",
            transform:"translateY(-50%)",
            width:32,height:32,borderRadius:"50%",
            background:"rgba(255,255,255,.9)",
            border:"1px solid #e8e8e8",
            cursor:"pointer",fontSize:13,color:"#333",
            boxShadow:"0 2px 10px rgba(0,0,0,.12)",
            display:"flex",alignItems:"center",justifyContent:"center",
            zIndex:5,
          }}>{ch}</button>
        ))}

        {/* side dot indicator */}
        <div style={{
          position:"absolute",right:-2,top:"50%",
          transform:"translateY(-50%)",
          display:"flex",flexDirection:"column",gap:6,
        }}>
          {SLIDES.map((_,i)=>(
            <div key={i} onClick={()=>setIdx(i)} style={{
              width:8,height:8,borderRadius:"50%",
              background:i===idx?"#999":"#ccc",
              cursor:"pointer",transition:"background .2s",
            }}/>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   6. CELEBRATION HEADER
════════════════════════════════════════════════════ */
function CelebrationHeader() {
  return (
    <div style={{background:"#fff",padding:"8px 28px 40px",textAlign:"center"}}>
      {/* quote */}
      <p style={{
        fontFamily:CG,fontSize:15,color:"#555",
        fontStyle:"italic",lineHeight:1.7,marginBottom:32,
      }}>
        "A moment captured in time,<br/>forever in our hearts"
      </p>
      <h2 style={{
        fontFamily:GV,fontSize:56,color:"#1a1a1a",lineHeight:1.05,
        marginBottom:14,
      }}>
        The Celebration<br/>Unfolds
      </h2>
      <div style={{width:56,height:1.5,background:"#ccc",margin:"0 auto 16px"}}/>
      <p style={{
        fontFamily:CG,fontSize:14,color:MUTED,lineHeight:1.8,
      }}>
        A day of sacred tradition and joyful<br/>
        celebration, crafted with love for you<br/>
        to share in our joy.
      </p>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   7. EVENT CARDS
════════════════════════════════════════════════════ */

/* Day 1 — Akhand Path illustration */
const Day1Illus = (
  <svg viewBox="0 0 400 320" style={{width:"100%",height:"100%",display:"block"}}>
    <defs>
      <linearGradient id="d1bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0a1428"/><stop offset="60%" stopColor="#1a2a50"/><stop offset="100%" stopColor="#0d1a38"/>
      </linearGradient>
      <linearGradient id="d1gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e8c87a"/><stop offset="100%" stopColor="#b8880a"/>
      </linearGradient>
    </defs>
    <rect width="400" height="320" fill="url(#d1bg)"/>
    {/* stars */}
    {[[20,18],[60,12],[110,22],[180,8],[250,16],[320,10],[370,20],[90,40],[200,35],[310,42],[150,55],[280,48]].map(([x,y],i)=>(
      <circle key={i} cx={x} cy={y} r={1.5} fill="white" opacity={.4+.05*i}/>
    ))}
    {/* SAROVAR */}
    <ellipse cx="200" cy="285" rx="170" ry="30" fill="#2a4a6a" opacity=".85"/>
    <ellipse cx="200" cy="288" rx="145" ry="20" fill="#1a3a5a" opacity=".6"/>
    {/* reflection streaks */}
    {[100,140,180,200,220,260,300].map((x,i)=>(
      <line key={i} x1={x} y1={278} x2={x+5} y2={296}
        stroke="rgba(255,200,100,.25)" strokeWidth="1.2"/>
    ))}
    {/* GURUDWARA */}
    <rect x="80" y="80" width="240" height="200" fill="#2a3860" opacity=".95"/>
    {/* main dome – lit gold */}
    <ellipse cx="200" cy="80" rx="82" ry="65" fill="#1e304a"/>
    <ellipse cx="200" cy="80" rx="66" ry="52" fill="#2a3e5a"/>
    <ellipse cx="200" cy="80" rx="50" ry="40" fill="#304868"/>
    <ellipse cx="200" cy="80" rx="32" ry="26" fill="#3a5878"/>
    <circle cx="200" cy="80" r="14" fill="#c9a227" opacity=".35"/>
    <line x1="200" y1="15" x2="200" y2="34" stroke="url(#d1gold)" strokeWidth="4"/>
    <circle cx="200" cy="13" r="9" fill="url(#d1gold)"/>
    <circle cx="200" cy="13" r="5" fill="#f5e06a"/>
    {/* lit windows */}
    {[100,140,180,220,260,300].map((x,i)=>(
      <rect key={i} x={x-9} y={165} width={18} height={30} rx={9}
        fill={`rgba(245,200,80,${.3+.08*(i%3)})`}/>
    ))}
    {/* arched entrance */}
    <rect x="184" y="225" width="32" height="55" rx="16" fill="rgba(255,200,80,.2)"/>
    {/* side minarets */}
    {[85,315].map((x,i)=>(
      <g key={i}>
        <rect x={x-12} y={110} width={24} height={165} fill="#1e2e48"/>
        <ellipse cx={x} cy={110} rx={16} ry={22} fill="#2a3e5a"/>
        <circle cx={x} cy={90} r={7} fill="#c9a227" opacity=".5"/>
        <line x1={x} y1={88} x2={x} y2={98} stroke="url(#d1gold)" strokeWidth="2"/>
        <circle cx={x} cy={86} r={5} fill="url(#d1gold)"/>
        {[130,160,195].map((y,j)=>(
          <rect key={j} x={x-6} y={y} width={12} height={20} rx={6}
            fill="rgba(245,200,80,.3)"/>
        ))}
      </g>
    ))}
    {/* golden marigold garlands */}
    <path d="M80,80 Q200,44 320,80" fill="none" stroke="#f5a623" strokeWidth="5" opacity=".8"/>
    <path d="M80,88 Q200,52 320,88" fill="none" stroke="#ff8c00" strokeWidth="2.5" opacity=".5"/>
    {Array.from({length:12}).map((_,i)=>(
      <g key={i} transform={`translate(${88+i*20},${80-Math.sin(i*Math.PI/11)*20})`}>
        <circle r={4} fill="#f5a623" opacity=".8"/>
      </g>
    ))}
    {/* sky lanterns */}
    {[[70,130],[120,110],[180,125],[250,105],[310,120],[360,135]].map(([x,y],i)=>(
      <g key={i} transform={`translate(${x},${y})`}>
        <ellipse cx={0} cy={0} rx={7} ry={10} fill="#f5a623" opacity=".65"/>
        <ellipse cx={0} cy={-4} rx={5} ry={4} fill="#ffcc44" opacity=".6"/>
        <line x1={0} y1={10} x2={0} y2={18} stroke="#f5a623" strokeWidth="1" opacity=".5"/>
      </g>
    ))}
    {/* BRIDE & GROOM SIKH */}
    <g transform="translate(172,220)">
      {/* bride */}
      <circle cx={10} cy={4} r={9} fill="#3a1808"/>
      <path d="M1,13 Q10,17 19,13 L21,48 Q10,52 -1,48Z" fill="#8b1a1a" opacity=".9"/>
      <path d="M-1,48 Q10,60 21,48 Q26,72 10,80 Q-6,72 -1,48Z" fill="#6a1010" opacity=".85"/>
    </g>
    <g transform="translate(200,222)">
      {/* groom */}
      <circle cx={10} cy={4} r={9} fill="#2c1808"/>
      <rect x={3} y={13} width={14} height={35} fill="#3a2808" rx={2}/>
      <rect x={2} y={48} width={6} height={20} fill="#2c2008"/>
      <rect x={10} y={48} width={6} height={20} fill="#2c2008"/>
    </g>
    {/* IK ONKAR */}
    <text x="200" y="70" textAnchor="middle" fill="#c9a227" fontSize="22" opacity=".55">ੴ</text>
    {/* ambient glow at base */}
    <ellipse cx="200" cy="280" rx="120" ry="12" fill="#c9a227" opacity=".12"/>
  </svg>
);

/* Day 2 — Sangeet Night illustration */
const Day2Illus = (
  <svg viewBox="0 0 400 320" style={{width:"100%",height:"100%",display:"block"}}>
    <defs>
      <linearGradient id="d2bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fffde8"/><stop offset="55%" stopColor="#fff3b0"/><stop offset="100%" stopColor="#ffc84a"/>
      </linearGradient>
    </defs>
    <rect width="400" height="320" fill="url(#d2bg)"/>
    {/* sky with light haze */}
    <rect width="400" height="160" fill="rgba(255,200,100,.18)"/>
    {/* YELLOW/PINK HALDI ARCH */}
    {/* marigold strings */}
    {[40,80,120,160,200,240,280,320,360].map((x,i)=>(
      <g key={i}>
        <line x1={x} y1={0} x2={x} y2={38+Math.abs(Math.sin(i))*12}
          stroke="#f5a623" strokeWidth="3.5" strokeLinecap="round"/>
        {Array.from({length:4}).map((_,j)=>(
          <circle key={j} cx={x} cy={8+j*10} r={3.5}
            fill={j%2===0?"#f5a623":"#ff8c00"} opacity=".9"/>
        ))}
      </g>
    ))}
    {/* pink floral arch top */}
    <path d="M80,40 Q200,0 320,40" fill="none" stroke="#f5a0b8" strokeWidth="6" opacity=".7"/>
    <path d="M60,48 Q200,8 340,48" fill="none" stroke="#f580a0" strokeWidth="3" opacity=".5"/>
    {/* arch flowers */}
    {[80,120,160,200,240,280,320].map((x,i)=>(
      <g key={i} transform={`translate(${x},${40-Math.sin((x-80)/240*Math.PI)*30})`}>
        <circle r={8} fill="#f580a0" opacity=".75"/>
        <circle r={5} fill="#f5a0c0" opacity=".9"/>
        <circle r={2} fill="white" opacity=".8"/>
      </g>
    ))}
    {/* HALDI MANDAP COLUMNS */}
    {[70,330].map((x,i)=>(
      <g key={i}>
        <rect x={x-10} y={50} width={20} height={220} fill="#f5e0a0" opacity=".8" rx={4}/>
        {Array.from({length:8}).map((_,j)=>(
          <rect key={j} x={x-10} y={50+j*28} width={20} height={6}
            fill="#f5a623" opacity=".5"/>
        ))}
      </g>
    ))}
    {/* MORE MARIGOLD STRINGS (hanging) */}
    {[100,140,180,220,260,300].map((x,i)=>(
      <g key={i}>
        {Array.from({length:7}).map((_,j)=>(
          <circle key={j} cx={x} cy={54+j*14} r={4}
            fill={j%2===0?"#f5c520":"#f5a623"} opacity=".8"/>
        ))}
      </g>
    ))}
    {/* CENTRAL STAGE */}
    <rect x="140" y="180" width="120" height="80" fill="#ffe8a0" opacity=".9" rx={4}/>
    {/* PINK BACKDROP */}
    <path d="M140,130 Q200,110 260,130 L260,185 Q200,170 140,185Z"
      fill="#f5b0c0" opacity=".85"/>
    {/* pool of haldi */}
    <ellipse cx="200" cy="280" rx="80" ry="22" fill="#ffd700" opacity=".65"/>
    <ellipse cx="200" cy="283" rx="60" ry="15" fill="#f5c000" opacity=".45"/>
    {/* BRIDE HALDI */}
    <g transform="translate(168,190)">
      <circle cx={10} cy={4} r={9} fill="#3a1808"/>
      <path d="M0,13 Q10,17 20,13 L22,45 Q10,50 -2,45Z" fill="#ffb347" opacity=".9"/>
    </g>
    {/* decorative marigold on ground */}
    {[100,130,160,200,240,270,300].map((x,i)=>(
      <g key={i} transform={`translate(${x},265)`}>
        <circle r={6} fill="#f5c520" opacity=".7"/>
        <circle r={3.5} fill="#f5a623" opacity=".9"/>
      </g>
    ))}
    {/* diyas */}
    {[85,150,250,315].map((x,i)=>(
      <g key={i} transform={`translate(${x},270)`}>
        <ellipse cx={0} cy={0} rx={7} ry={5} fill="#c9a227" opacity=".8"/>
        <ellipse cx={0} cy={-3} rx={3} ry={4} fill="#ff8c00" opacity=".75"/>
        <ellipse cx={0} cy={-5} rx={2} ry={3} fill="#ffcc44" opacity=".85"/>
      </g>
    ))}
    {/* leaves & petals on ground */}
    {[110,145,170,210,240,275,310].map((x,i)=>(
      <ellipse key={i} cx={x} cy={295} rx={7} ry={4}
        fill={["#6aaa50","#f580a0","#f5a623","#ff6b6b","#6aaa50","#f580a0","#f5c520"][i]}
        opacity=".7" transform={`rotate(${i*25} ${x} 295)`}/>
    ))}
    {/* highlight glow */}
    <ellipse cx="200" cy="160" rx="100" ry="50" fill="rgba(255,200,100,.12)"/>
  </svg>
);

/* Day 3 — Anand Karaj night wedding */
const Day3Illus = (
  <svg viewBox="0 0 400 320" style={{width:"100%",height:"100%",display:"block"}}>
    <defs>
      <linearGradient id="d3bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#050d28"/><stop offset="55%" stopColor="#0d1e48"/><stop offset="100%" stopColor="#080f1e"/>
      </linearGradient>
      <linearGradient id="d3gd" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e8c87a"/><stop offset="100%" stopColor="#b8880a"/>
      </linearGradient>
    </defs>
    <rect width="400" height="320" fill="url(#d3bg)"/>
    {/* stars */}
    {[[15,15],[55,10],[100,20],[165,8],[230,14],[295,8],[355,18],[80,36],[190,30],[310,38],[140,50],[270,44],[40,60],[380,55]].map(([x,y],i)=>(
      <circle key={i} cx={x} cy={y} r={1.5} fill="white" opacity={.35+.06*i}/>
    ))}
    {/* GOLDEN MARIGOLD TORANS at top */}
    <path d="M0,0 Q200,-12 400,0" fill="none" stroke="#f5a623" strokeWidth="6" opacity=".75"/>
    {Array.from({length:22}).map((_,i)=>(
      <g key={i} transform={`translate(${10+i*18},${3-Math.sin(i*Math.PI/21)*6})`}>
        <circle r={5} fill={i%2===0?"#f5a623":"#ff8c00"} opacity=".85"/>
        <circle r={2.5} fill="#ffcc44" opacity=".7"/>
      </g>
    ))}
    {/* CHANDELIERS */}
    {[70,200,330].map((x,i)=>(
      <g key={i}>
        <line x1={x} y1={0} x2={x} y2={28} stroke="url(#d3gd)" strokeWidth="2"/>
        <ellipse cx={x} cy={36} rx={26} ry={11} fill="#c9a227" opacity=".7"/>
        {[-18,-9,0,9,18].map((dx,j)=>(
          <g key={j}>
            <line x1={x+dx} y1={36} x2={x+dx} y2={58+j*1.5} stroke="#c9a227" strokeWidth=".8"/>
            <ellipse cx={x+dx} cy={61+j*1.5} rx={4} ry={6} fill="#aaddee" opacity=".8"/>
            <circle cx={x+dx} cy={59+j*1.5} r={2} fill="white" opacity=".45"/>
          </g>
        ))}
      </g>
    ))}
    {/* GOLDEN PALACE */}
    <rect x="70" y="100" width="260" height="190" fill="#0d1e38" opacity=".95"/>
    {/* main dome */}
    <ellipse cx="200" cy="100" rx="85" ry="68" fill="#12244a"/>
    <ellipse cx="200" cy="100" rx="68" ry="54" fill="#18305a"/>
    <ellipse cx="200" cy="100" rx="50" ry="40" fill="#1e3a68"/>
    <circle cx="200" cy="100" r="18" fill="#c9a227" opacity=".25"/>
    <line x1="200" y1="32" x2="200" y2="50" stroke="url(#d3gd)" strokeWidth="4"/>
    <circle cx="200" cy="30" r="9" fill="url(#d3gd)"/>
    <circle cx="200" cy="30" r={5} fill="#f5e06a"/>
    {/* glow around finial */}
    <circle cx="200" cy="30" r="18" fill="#c9a227" opacity=".12"/>
    {/* arch windows lit gold */}
    {[90,128,166,200,234,272,310].map((x,i)=>(
      <rect key={i} x={x-9} y={180} width={18} height={32} rx={9}
        fill={`rgba(245,200,80,${.25+.08*(i%3)})`}/>
    ))}
    {/* grand entrance */}
    <rect x="183" y="242" width="34" height="48" rx="17" fill="rgba(255,200,80,.22)"/>
    {/* side minarets */}
    {[75,325].map((x,i)=>(
      <g key={i}>
        <rect x={x-13} y={120} width={26} height={160} fill="#0d1a30"/>
        <ellipse cx={x} cy={120} rx={17} ry={22} fill="#12244a"/>
        <circle cx={x} cy={100} r={7} fill="#c9a227" opacity=".4"/>
        <line x1={x} y1={98} x2={x} y2={108} stroke="url(#d3gd)" strokeWidth="2"/>
        <circle cx={x} cy={96} r={4.5} fill="url(#d3gd)"/>
        {[145,175,210].map((y,j)=>(
          <rect key={j} x={x-7} y={y} width={14} height={22} rx={7}
            fill="rgba(245,200,80,.28)"/>
        ))}
      </g>
    ))}
    {/* ILLUMINATED PATHWAY */}
    <path d="M160,290 L200,200 L240,290Z" fill="rgba(245,200,80,.14)"/>
    <path d="M150,320 L200,195 L250,320Z" fill="rgba(245,200,80,.08)"/>
    {/* reflecting pool */}
    <ellipse cx="200" cy="302" rx="130" ry="16" fill="#1a3a5a" opacity=".8"/>
    {[140,165,195,205,235,260].map((x,i)=>(
      <line key={i} x1={x} y1={298} x2={x+5} y2={308}
        stroke="rgba(255,200,80,.2)" strokeWidth="1.2"/>
    ))}
    {/* BRIDE & GROOM — groom white, bride red */}
    <g transform="translate(178,220)">
      {/* BRIDE — red */}
      <circle cx={10} cy={4} r={9} fill="#3a1010"/>
      <path d="M1,13 Q10,17 19,13 L21,52 Q10,56 -1,52Z" fill="#c0392b" opacity=".92"/>
      <path d="M-1,52 Q10,64 21,52 Q28,80 10,92 Q-8,80 -1,52Z" fill="#8b1a1a" opacity=".88"/>
    </g>
    <g transform="translate(208,223)">
      {/* GROOM — white kurta */}
      <circle cx={10} cy={4} r={9} fill="#2c1808"/>
      <rect x={2} y={13} width={16} height={36} fill="rgba(255,255,255,.85)" rx={2}/>
      <rect x={1} y={49} width={7} height={22} fill="rgba(255,255,255,.7)"/>
      <rect x={10} y={49} width={7} height={22} fill="rgba(255,255,255,.7)"/>
    </g>
    {/* sky lanterns */}
    {[[50,145],[100,120],[155,138],[260,118],[320,142],[370,130]].map(([x,y],i)=>(
      <g key={i} transform={`translate(${x},${y})`}>
        <ellipse cx={0} cy={0} rx={7} ry={11} fill="#f5a623" opacity=".6"/>
        <ellipse cx={0} cy={-5} rx={5} ry={4} fill="#ffcc44" opacity=".55"/>
        <line x1={0} y1={11} x2={0} y2={20} stroke="#f5a623" strokeWidth="1" opacity=".45"/>
      </g>
    ))}
    {/* flowers on steps */}
    {[110,140,170,200,230,260,290].map((x,i)=>(
      <circle key={i} cx={x} cy={280} r={4}
        fill={["#ff6b6b","#f5a623","#ffcc44","#ff8c00","#c0392b","#f5a623","#ff6b6b"][i]}
        opacity=".8"/>
    ))}
    {/* ambient pool glow */}
    <ellipse cx="200" cy="302" rx="100" ry="10" fill="#c9a227" opacity=".1"/>
  </svg>
);

/* venue photo illustrations */
const GurudwaraVenue = (
  <svg viewBox="0 0 400 180" style={{width:"100%",height:"100%",display:"block"}}>
    <defs>
      <linearGradient id="gvbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ddeeff"/><stop offset="100%" stopColor="#aaccee"/>
      </linearGradient>
    </defs>
    <rect width="400" height="180" fill="url(#gvbg)"/>
    <rect y="140" width="400" height="40" fill="#5a8850"/>
    <rect x="80" y="40" width="240" height="120" fill="#f0e8d8"/>
    <ellipse cx="200" cy="40" rx="60" ry="48" fill="#e4d8c0"/>
    <ellipse cx="200" cy="40" rx="46" ry="36" fill="#eedcc8"/>
    <line x1="200" y1="-8" x2="200" y2="8" stroke="#c9a227" strokeWidth="4"/>
    <circle cx="200" cy="-10" r="8" fill="#c9a227"/>
    {[110,290].map((x,i)=>(
      <g key={i}>
        <rect x={x-10} y={60} width={20} height={90} fill="#e4d8c0"/>
        <ellipse cx={x} cy={60} rx={14} ry={18} fill="#eedcc8"/>
        <circle cx={x} cy={43} r={4} fill="#c9a227"/>
      </g>
    ))}
    {[130,165,200,235,270].map((x,i)=>(
      <rect key={i} x={x-8} y={105} width={16} height={26} rx={8} fill="rgba(0,0,0,.18)"/>
    ))}
    <rect x="184" y="130" width="32" height="30" rx="16" fill="rgba(0,0,0,.15)"/>
    {[25,50,330,360].map((x,i)=>(
      <g key={i}><rect x={x-3} y={100} width={6} height={45} fill="#5a7040"/>
      <ellipse cx={x} cy={98} rx={18} ry={24} fill="#6a9050"/></g>
    ))}
    <ellipse cx="200" cy="170" rx="120" ry="10" fill="#7ab8cc" opacity=".45"/>
  </svg>
);

const SangeetVenue = (
  <svg viewBox="0 0 400 180" style={{width:"100%",height:"100%",display:"block"}}>
    <defs>
      <radialGradient id="svbg" cx="50%" cy="30%" r="55%">
        <stop offset="0%" stopColor="#1a0050"/><stop offset="100%" stopColor="#04000e"/>
      </radialGradient>
    </defs>
    <rect width="400" height="180" fill="url(#svbg)"/>
    {/* draping ceiling */}
    {[0,80,160,240,320].map((x,i)=>(
      <path key={i} d={`M${x},0 Q${x+40},60 ${x+80},0`}
        fill={i%2===0?"#4a0080":"#6a0090"} opacity=".7"/>
    ))}
    {/* chandeliers */}
    {[80,200,320].map((x,i)=>(
      <g key={i}>
        <circle cx={x} cy={30} r={16} fill="rgba(255,220,80,.5)"/>
        <circle cx={x} cy={30} r={10} fill="rgba(255,240,120,.4)"/>
        {[-10,-5,0,5,10].map((dx,j)=>(
          <line key={j} x1={x+dx} y1={46} x2={x+dx} y2={62}
            stroke="rgba(180,220,255,.7)" strokeWidth="1"/>
        ))}
      </g>
    ))}
    {/* round tables */}
    {[60,145,240,330].map((x,i)=>(
      <g key={i}>
        <ellipse cx={x} cy={140} rx={28} ry={8} fill="#2a0040" opacity=".9"/>
        <rect x={x-3} y={108} width={6} height={32} fill="#200030"/>
        <ellipse cx={x} cy={105} rx={24} ry={6} fill="#360060" opacity=".8"/>
      </g>
    ))}
    {/* purple/pink ambient glow */}
    <ellipse cx="200" cy="80" rx="200" ry="70" fill="#c850c0" opacity=".08"/>
    <ellipse cx="200" cy="80" rx="140" ry="50" fill="#8020d0" opacity=".07"/>
    {/* fairy lights */}
    {Array.from({length:20}).map((_,i)=>(
      <circle key={i} cx={10+i*20} cy={12} r={3}
        fill={i%3===0?"#ff80ff":i%3===1?"#80ffff":"#ffff80"} opacity=".85"/>
    ))}
  </svg>
);

const AnandKarajVenue = (
  <svg viewBox="0 0 400 180" style={{width:"100%",height:"100%",display:"block"}}>
    <defs>
      <linearGradient id="avbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e8f0f8"/><stop offset="100%" stopColor="#c0d4e8"/>
      </linearGradient>
    </defs>
    <rect width="400" height="180" fill="url(#avbg)"/>
    <rect y="138" width="400" height="42" fill="#6aaa60"/>
    <rect x="76" y="30" width="248" height="130" fill="#f5ead8"/>
    <ellipse cx="200" cy="30" rx="68" ry="54" fill="#e8d8b8"/>
    <ellipse cx="200" cy="30" rx="52" ry="42" fill="#f0e4c8"/>
    <line x1="200" y1="-24" x2="200" y2="-8" stroke="#c9a227" strokeWidth="4"/>
    <circle cx="200" cy="-26" r="8" fill="#c9a227"/>
    {[115,285].map((x,i)=>(
      <g key={i}>
        <rect x={x-11} y={55} width={22} height={105} fill="#e8d8b8"/>
        <ellipse cx={x} cy={55} rx={15} ry={20} fill="#f0e4c8"/>
        <circle cx={x} cy={36} r={5} fill="#c9a227"/>
      </g>
    ))}
    {[130,165,200,235,270].map((x,i)=>(
      <rect key={i} x={x-8} y={102} width={16} height={28} rx={8} fill="rgba(0,0,0,.18)"/>
    ))}
    <rect x="186" y="128} " width="28" height="32" rx="14" fill="rgba(0,0,0,.15)"/>
    {[22,52,330,362].map((x,i)=>(
      <g key={i}><rect x={x-3} y={95} width={6} height={48} fill="#5a7040"/>
      <ellipse cx={x} cy={93} rx={20} ry={26} fill="#6a9050"/></g>
    ))}
    <ellipse cx="200" cy="172" rx="130" ry="12" fill="#7ab8cc" opacity=".45"/>
    <text x="200" y="170" textAnchor="middle" fill="rgba(255,255,255,.6)" fontSize="10" fontFamily="'Lato',sans-serif" letterSpacing="1">HOLLYWOOD GURUDWARA · PUNE</text>
  </svg>
);

const EVENTS = [
  {
    num:1,
    illus: Day1Illus,
    title:"Samapti Sri Akhand Path Sahib Ji",
    day:"THURS", date:"04", month:"June", year:"2026",
    times:["12:00 PM – 1:30 PM","(Followed by Preeti Bhoj)"],
    venue:"Gurudwara Sri Guru Tegh Bahadur\nLangar Sahib, Chh. Sambhajinagar, A'bad",
    venuePhoto: GurudwaraVenue,
    maps:"https://maps.google.com/?q=Gurudwara+Sri+Guru+Tegh+Bahadur+Aurangabad",
  },
  {
    num:2,
    illus: Day2Illus,
    title:"Sangeet Night",
    day:"TUES", date:"09", month:"June", year:"2026",
    times:["8:30 PM Onwards","(Followed by Cocktail & Dinner)"],
    venue:"The Imperial Hall,\nCorinthians Club, Pune",
    venuePhoto: SangeetVenue,
    maps:"https://maps.google.com/?q=Corinthians+Club+Pune",
  },
  {
    num:3,
    illus: Day3Illus,
    title:"Anand Karaj",
    day:"WED", date:"10", month:"June", year:"2026",
    times:["Baraat Swagat : 12:00 PM","Phere : Taaron Ki Chhaon Mein • 1:00 PM","(Followed by Lunch)"],
    venue:"Gurudwara Guru Nanak Darbar Camp,\nPune (Hollywood Gurudwara)",
    venuePhoto: AnandKarajVenue,
    maps:"https://maps.google.com/?q=Gurudwara+Guru+Nanak+Darbar+Camp+Pune",
  },
];

function EventCard({ ev }) {
  return (
    <div style={{background:"#fff", padding:"32px 0 28px"}}>
      {/* Day label */}
      <h3 style={{
        fontFamily:PD, fontSize:38, fontStyle:"italic",
        color:"#1a1a1a", textAlign:"center", marginBottom:18,
      }}>Day {ev.num}</h3>

      {/* illustration card */}
      <div style={{
        margin:"0 18px", borderRadius:14, overflow:"hidden",
        boxShadow:"0 6px 28px rgba(0,0,0,.14)",
        position:"relative",
      }}>
        <div style={{height:310, position:"relative"}}>
          {ev.illus}
          {/* text overlay */}
          <div style={{
            position:"absolute", inset:0,
            background:"linear-gradient(to bottom, rgba(0,0,0,.1) 0%, rgba(0,0,0,.08) 50%, rgba(0,0,0,.55) 100%)",
          }}/>
          {/* event name top */}
          <div style={{
            position:"absolute", top:16, left:0, right:0,
            textAlign:"center", padding:"0 14px",
          }}>
            <h4 style={{
              fontFamily:GV, color:"#fff", fontSize:36, lineHeight:1.1,
              textShadow:"0 2px 10px rgba(0,0,0,.5)",
            }}>{ev.title}</h4>
          </div>
          {/* date & time at bottom */}
          <div style={{
            position:"absolute", bottom:0, left:0, right:0,
            padding:"10px 18px 14px",
            background:"rgba(0,0,0,.28)",
            backdropFilter:"blur(6px)",
            WebkitBackdropFilter:"blur(6px)",
          }}>
            {/* date row */}
            <div style={{
              display:"flex", alignItems:"center",
              justifyContent:"center", gap:14, marginBottom:4,
            }}>
              <span style={{fontFamily:PD,color:"rgba(255,255,255,.8)",fontSize:11,letterSpacing:1.5}}>{ev.day}</span>
              <div style={{width:1,height:28,background:"rgba(255,255,255,.35)"}}/>
              <span style={{fontFamily:PD,color:"#fff",fontSize:46,fontWeight:700,lineHeight:1,textShadow:"0 2px 6px rgba(0,0,0,.3)"}}>{ev.date}</span>
              <div style={{width:1,height:28,background:"rgba(255,255,255,.35)"}}/>
              <span style={{fontFamily:PD,color:"rgba(255,255,255,.8)",fontSize:11,letterSpacing:1.5}}>{ev.month}</span>
            </div>
            <div style={{textAlign:"center",marginBottom:4}}>
              <div style={{height:.8,background:"rgba(255,255,255,.3)",margin:"3px 20px"}}/>
              <span style={{fontFamily:LT,color:"rgba(255,255,255,.6)",fontSize:9,letterSpacing:2}}>{ev.year}</span>
            </div>
            {ev.times.map((t,i)=>(
              <p key={i} style={{
                fontFamily:i===0?PD:CG,
                color: i===0?"#fff":"rgba(255,255,255,.78)",
                fontSize: i===0?13.5:12,
                textAlign:"center", letterSpacing:.5,
                fontWeight: i===0?600:400, marginTop:i===0?4:2,
              }}>{t}</p>
            ))}
          </div>
        </div>
      </div>

      {/* venue photo */}
      <div style={{
        margin:"14px 18px 0",
        borderRadius:12, overflow:"hidden",
        height:158, border:"1px solid #f0f0f0",
        boxShadow:"0 3px 12px rgba(0,0,0,.08)",
      }}>
        {ev.venuePhoto}
      </div>

      {/* venue name & maps */}
      <div style={{textAlign:"center",padding:"12px 28px 0"}}>
        <p style={{
          fontFamily:GV, fontSize:22, color:"#1a1a1a",
          lineHeight:1.55, whiteSpace:"pre-line",
        }}>{ev.venue}</p>
        <a href={ev.maps} target="_blank" rel="noreferrer" style={{
          display:"inline-block", marginTop:12,
          border:"1.5px solid #2a2a2a", borderRadius:999,
          padding:"8px 28px",
          fontFamily:CG, fontSize:13.5, color:"#1a1a1a",
          textDecoration:"none", letterSpacing:.8,
        }}>See on Maps</a>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   8. RSVP
════════════════════════════════════════════════════ */
function RSVP() {
  const [form,setForm]=useState({name:"",phone:"",attend:"",days:"",guests:"1",kids:"0",note:""});
  const [done,setDone]=useState(false);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));

  const inp = {
    width:"100%", padding:"12px 14px",
    border:"1px solid #e5e5e5", borderRadius:8,
    fontSize:14, background:"#fafafa",
    outline:"none", color:"#1a1a1a", marginTop:6,
    fontFamily:LT, transition:"border .2s",
  };
  const lbl = {
    fontFamily:LT, fontSize:13.5, color:"#333",
    display:"block", marginTop:20, fontWeight:500,
  };

  if(done) return (
    <div style={{padding:"72px 28px",textAlign:"center",background:"#fff"}}>
      <div style={{fontSize:52,marginBottom:12}}>🎉</div>
      <h3 style={{fontFamily:GV,fontSize:52,color:"#2d5016",marginBottom:8}}>Thank You!</h3>
      <p style={{fontFamily:CG,fontSize:15,color:MUTED,lineHeight:1.8}}>
        We've received your RSVP.<br/>Can't wait to celebrate with you!
      </p>
      <p style={{fontFamily:GV,fontSize:28,color:RED,marginTop:18}}>#NeeSHKwalaLove</p>
    </div>
  );

  return (
    <div style={{background:"#fff",padding:"52px 26px 64px",borderTop:"1px solid #f0f0f0"}}>
      <h2 style={{
        fontFamily:GV, fontSize:58, color:"#1a1a1a",
        textAlign:"center", lineHeight:.95, marginBottom:12,
      }}>RSVP Kindly</h2>
      <div style={{width:50,height:1.5,background:"#ccc",margin:"0 auto 18px"}}/>
      <p style={{
        fontFamily:CG, fontSize:14.5, color:MUTED,
        textAlign:"center", lineHeight:1.8, marginBottom:28,
      }}>
        We eagerly await your confirmation<br/>to celebrate our union.
      </p>

      <form onSubmit={e=>{e.preventDefault();setDone(true);}}>
        <label style={lbl}>Your Full Name <span style={{color:RED}}>*</span></label>
        <input required style={inp} value={form.name}
          onChange={e=>set("name",e.target.value)} placeholder="Enter your full name"/>

        <label style={lbl}>Phone Number <span style={{color:RED}}>*</span></label>
        <input required type="tel" style={inp} value={form.phone}
          onChange={e=>set("phone",e.target.value)} placeholder="+91 00000 00000"/>

        <label style={lbl}>Will you be attending? <span style={{color:RED}}>*</span></label>
        <select required style={inp} value={form.attend}
          onChange={e=>set("attend",e.target.value)}>
          <option value="">Please Select</option>
          <option value="yes">Yes, I'll be there! 🎉</option>
          <option value="no">Unfortunately, no</option>
          <option value="maybe">Maybe</option>
        </select>

        <label style={lbl}>Which day(s) will you attend?</label>
        <select style={inp} value={form.days}
          onChange={e=>set("days",e.target.value)}>
          <option value="">Please Select</option>
          <option value="d1">Day 1 – Akhand Path (4 June)</option>
          <option value="d2">Day 2 – Sangeet Night (9 June)</option>
          <option value="d3">Day 3 – Anand Karaj (10 June)</option>
          <option value="all">All Days</option>
        </select>

        <label style={lbl}>Number of Guests (including yourself) <span style={{color:RED}}>*</span></label>
        <input required type="number" min="1" max="20" style={inp} value={form.guests}
          onChange={e=>set("guests",e.target.value)}/>

        <label style={lbl}>Number of Kids Below 10</label>
        <input type="number" min="0" max="15" style={inp} value={form.kids}
          onChange={e=>set("kids",e.target.value)}/>

        <label style={lbl}>Special Notes / Dietary Requirements</label>
        <textarea rows={3} style={{...inp,resize:"vertical"}} value={form.note}
          onChange={e=>set("note",e.target.value)} placeholder="Any dietary requirements…"/>

        <button type="submit" style={{
          width:"100%", marginTop:28,
          background:RED, color:"#fff",
          border:"none", borderRadius:999,
          padding:"15px 0",
          fontFamily:PD, fontSize:15, letterSpacing:2.5,
          cursor:"pointer", fontStyle:"italic",
          boxShadow:`0 6px 24px ${RED}44`,
          transition:"opacity .15s",
        }}>CONFIRM RSVP</button>
      </form>

      <style>{`
        input:focus,select:focus,textarea:focus{
          border-color:${RED}!important;
          box-shadow:0 0 0 3px rgba(192,57,43,.08);
          background:#fff!important;
        }
        button[type=submit]:hover{opacity:.88}
      `}</style>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   FOOTER
════════════════════════════════════════════════════ */
function Footer() {
  return (
    <div style={{
      background:RED, color:"#fff",
      textAlign:"center", padding:"36px 24px 48px",
    }}>
      <p style={{fontFamily:GV,fontSize:42,color:"#fff",marginBottom:4}}>
        Kawalpreet &amp; Avneesh
      </p>
      <p style={{fontFamily:LT,fontSize:11,letterSpacing:3,opacity:.65,marginBottom:16}}>
        WEDNESDAY · 10 JUNE 2026
      </p>
      <div style={{width:40,height:1,background:"rgba(255,255,255,.3)",margin:"0 auto 14px"}}/>
      <p style={{fontFamily:GV,fontSize:26,color:"#f5d16a"}}>#NeeSHKwalaLove</p>
      <p style={{fontFamily:LT,fontSize:10,letterSpacing:1.5,opacity:.45,marginTop:14}}>
        WITH LOVE FROM THE MUCHAL FAMILY
      </p>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   ROOT APP
════════════════════════════════════════════════════ */
function Divider() {
  return <div style={{height:1,background:"#eeeeee",margin:"0 24px"}}/>;
}

export default function App() {
  const [phase,setPhase]=useState("cover"); // cover | card | site

  const handleOpen = useCallback(()=>{
    setPhase("card");
    setTimeout(()=>setPhase("site"),1200);
  },[]);

  return (
    <div style={{position:"relative",minHeight:"100vh",background:"#fff",maxWidth:480,margin:"0 auto"}}>
      {/* envelope */}
      {phase==="cover" && <EnvelopeCover onOpen={handleOpen}/>}

      {/* brief inner card flash */}
      {phase==="card" && (
        <div style={{animation:"fadeIn .35s ease"}}>
          <InnerCard/>
        </div>
      )}

      {/* full site */}
      {phase==="site" && (
        <div style={{animation:"fadeIn .5s ease"}}>
          <InnerCard/>
          <Hero/>
          <Gallery/>
          <CelebrationHeader/>
          <EventCard ev={EVENTS[0]}/>
          <Divider/>
          <EventCard ev={EVENTS[1]}/>
          <Divider/>
          <EventCard ev={EVENTS[2]}/>
          <Divider/>
          <RSVP/>
          <Footer/>
        </div>
      )}

      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
      `}</style>
    </div>
  );
}
