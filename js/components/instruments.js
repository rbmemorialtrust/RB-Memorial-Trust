/* R.B Memorial Trust — Line drawings of Ratan Babu's five instruments. */
let clipN=0;
function bowl(cx,top,hw,bottom,L){const id="bc"+(clipN++),d=`M${cx-hw} ${top}Q${cx-hw} ${bottom} ${cx} ${bottom}Q${cx+hw} ${bottom} ${cx+hw} ${top}Z`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path class="bb" d="${d}"/><rect class="bw" clip-path="url(#${id})" x="${cx-hw}" y="${L}" width="${hw*2}" height="${bottom-L+2}"/><path class="bl" d="${d}"/><ellipse class="rim" cx="${cx}" cy="${top}" rx="${hw}" ry="${(hw*.22).toFixed(1)}"/>`;}

const INSTR_ART={
 bansuri:()=>`<svg class="ill" viewBox="0 0 160 100"><g transform="rotate(-14 80 58)"><rect class="s m" x="8" y="52" width="144" height="12" rx="6"/><path class="g" d="M20 52v12M24 52v12M136 52v12M140 52v12"/><ellipse class="k" cx="36" cy="58" rx="3.2" ry="2.2"/>${[70,82,94,106,118,128].map(x=>`<circle class="k" cx="${x}" cy="58" r="2.2"/>`).join("")}</g>${note(118,30)}${note(138,22,"d2")}</svg>`,
 harmonium:()=>{const wk=[...Array(15)].map((_,i)=>`<path class="ln" d="M${38+i*6} 42v16"/>`).join(""),bk=[41,47,59,65,71,83,89,101,107,113,125].map(x=>`<rect class="k" x="${x-1.8}" y="42" width="3.6" height="9" rx=".8"/>`).join("");
   return `<svg class="ill" viewBox="0 0 160 100"><path class="ln" d="M28 40L16 45L28 50L16 55L28 60L16 65L28 70L16 75L28 80"/><rect class="s m" x="28" y="34" width="106" height="52" rx="4"/><rect class="s" x="34" y="42" width="94" height="16" rx="2"/>${wk}${bk}${[46,62,78,94,110,124].map(x=>`<circle class="s l" cx="${x}" cy="72" r="3.4"/>`).join("")}</svg>`;},
 jhal:()=>`<svg class="ill" viewBox="0 0 160 100"><path class="g" d="M58 44C66 18 96 18 104 52"/><g transform="rotate(-10 56 54)"><ellipse class="s m" cx="56" cy="54" rx="38" ry="13"/><ellipse class="g" cx="56" cy="54" rx="27" ry="8.5"/><ellipse class="s m" cx="56" cy="50" rx="10" ry="5"/></g><g transform="rotate(12 106 64)"><ellipse class="s m" cx="106" cy="64" rx="38" ry="13"/><ellipse class="g" cx="106" cy="64" rx="27" ry="8.5"/><ellipse class="s m" cx="106" cy="60" rx="10" ry="5"/></g></svg>`,
 tabla:()=>{const st=[0,1,2,3,4,5].map(i=>`<path class="ln" d="M${34+i*7.4} 42L${37+i*6} 86"/>`).join("");
   return `<svg class="ill" viewBox="0 0 160 100"><ellipse class="s m" cx="53" cy="90" rx="22" ry="4.5"/><path class="s l" d="M31 40L75 40L71 88L35 88Z"/>${st}<path class="ln" d="M33 74H73"/><ellipse class="s" cx="53" cy="40" rx="22" ry="6.5"/><ellipse class="k" cx="53" cy="40" rx="8" ry="2.6"/><ellipse class="s m" cx="112" cy="92" rx="26" ry="4.5"/><path class="s m" d="M82 50C82 84 96 90 112 90C128 90 142 84 142 50Z"/><path class="ln" d="M90 54L102 88M112 58V90M134 54L122 88"/><ellipse class="s" cx="112" cy="50" rx="30" ry="8"/><ellipse class="k" cx="104" cy="50" rx="9" ry="3"/></svg>`;},
 jaltarang:()=>`<svg class="ill" viewBox="0 0 160 100">${[0,1,2,3,4].map(i=>bowl(22+i*29,56,12,84,62+i*3.6)).join("")}<path class="ln" style="stroke-width:1.8" d="M58 18L80 50M96 14L104 48"/><circle class="s m" cx="80" cy="50" r="2.6"/><circle class="s m" cx="104" cy="48" r="2.6"/>${note(132,30,"d2")}</svg>`};
$("#instruments").innerHTML=[
 ["bansuri","Bansuri","बाँसुरी","The bamboo flute, played sideways. Its soft, breathy tone is at the heart of Indian classical and devotional music."],
 ["harmonium","Harmonium","हारमोनियम","A hand-pumped reed keyboard that accompanies bhajans, kirtans and songs across North India."],
 ["jhal","Jhal","झाल","A pair of metal cymbals that keeps the beat in kirtans and folk singing in Bihar and eastern India."],
 ["tabla","Tabla","तबला","A pair of hand drums, the smaller dayan and the larger bayan, that gives Hindustani music its rhythm."],
 ["jaltarang","Jal Tarang","जलतरंग","Porcelain bowls tuned with water and struck with light sticks. An ancient Indian melodic instrument."]
].map(([k,n,h,p])=>`<article class="card inst"><div class="art">${INSTR_ART[k]()}</div><div class="body"><h3>${n}</h3><span class="hi" lang="hi">${h}</span><p>${p}</p></div></article>`).join("");
