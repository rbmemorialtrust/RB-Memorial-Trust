/* R.B Memorial Trust — Theme icons, the four traits and the decorative vine. */
/* ---- Theme: nature, animals and music ---- */
const IC={
 nature:`<svg class="ico" viewBox="0 0 24 24"><path d="M12 22V11"/><path d="M12 14C12 8 8 5 3 5c0 5 4 9 9 9z"/><path d="M12 11c0-5 3-8 9-8 0 6-4 8-9 8z"/></svg>`,
 animals:`<svg class="ico" viewBox="0 0 24 24"><circle cx="6.5" cy="10" r="1.9"/><circle cx="10" cy="6.2" r="1.9"/><circle cx="14" cy="6.2" r="1.9"/><circle cx="17.5" cy="10" r="1.9"/><path d="M12 11.5c-3 0-5.5 3.3-5.5 5.8 0 1.9 1.5 2.9 3.1 2.9 1 0 1.5-.6 2.4-.6s1.4.6 2.4.6c1.6 0 3.1-1 3.1-2.9 0-2.5-2.5-5.8-5.5-5.8z"/></svg>`,
 music:`<svg class="ico" viewBox="0 0 24 24"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>`,
 inst:`<svg class="ico" viewBox="0 0 24 24"><path d="M3 18 18 3l3 3L6 21z"/><circle cx="8.6" cy="15.4" r=".8"/><circle cx="11.6" cy="12.4" r=".8"/><circle cx="14.6" cy="9.4" r=".8"/><path d="M5.3 15.7l3 3"/></svg>`,

 wisdom:`<svg class="ico" viewBox="0 0 24 24"><path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z"/><path d="M12 6.5v13"/></svg>`,
 service:`<svg class="ico" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 5a5.2 5.2 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg>`};
$("#traits").innerHTML=[["nature","Nature lover","He found peace and joy in the natural world."],["animals","Animal lover","His kindness reached animals as well as people."],["music","Music lover","Music was one of the great joys of his life."],["inst","Instrument player","Bansuri, harmonium, jhal, tabla and jal tarang."]].map(([k,h,p])=>`<div class="trait t-${k}"><span class="ic">${IC[k]}</span><div><b>${h}</b><span>${p}</span></div></div>`).join("");

const note=(x,y,c="")=>`<g transform="translate(${x} ${y})"><g class="note ${c}"><path class="ns" d="M0 0V-13l8-2.6V-3"/><ellipse class="nf" cx="-2.6" cy="0" rx="3" ry="2.2"/><ellipse class="nf" cx="5.4" cy="-3" rx="3" ry="2.2"/></g></g>`;
function vineSVG(){
  const W=1100,y=x=>48+8*Math.sin(x/95)+3.5*Math.sin(x/37);
  let d=`M0 ${y(0).toFixed(1)}`;for(let x=6;x<=W;x+=6)d+=`L${x} ${y(x).toFixed(1)}`;
  let s=`<svg class="ill" viewBox="0 0 ${W} 96"><path class="v" d="${d}"/>`,i=0;
  for(let x=24;x<W;x+=46){if(x>440&&x<700)continue;const up=i++%2,a=up?-48+(i*7%14):44-(i*5%12);
    s+=`<g transform="translate(${x} ${y(x).toFixed(1)}) rotate(${a})"><g class="sway${up?" o":""}"><path class="s l" d="M0 0Q9-7 19 0Q9 7 0 0Z"/><path class="ln" d="M3 0H15"/></g></g>`;
    if(i%4===2)s+=`<g transform="translate(${x+20} ${(y(x+20)+2).toFixed(1)})"><circle class="fl" r="3.6"/><circle class="s" r="1.4" style="stroke-width:1"/></g>`;}
  const fy=(y(570)-16).toFixed(1);
  s+=`<g transform="translate(570 ${fy}) rotate(-5)"><rect class="s m" x="-100" y="-5.5" width="200" height="11" rx="5.5"/><path class="g" d="M-86 -5.5v11M-81 -5.5v11M81 -5.5v11M86 -5.5v11"/><ellipse class="k" cx="-64" cy="0" rx="3.2" ry="2"/>${[-6,7,20,36,49,62].map(x=>`<circle class="k" cx="${x}" r="2"/>`).join("")}</g>`;
  s+=note(690,+fy-6)+note(712,+fy-14,"d2")+note(668,+fy-20,"d3");
  const by=y(905).toFixed(1);
  s+=`<g transform="translate(905 ${by})"><path class="ln" d="M-2 0v-6M3 0v-6"/><path class="s m" d="M-12 -14C-12 -22 -2 -25 6 -21C13 -17 15 -11 12 -7L26 -2L10 -4C4 -2 -6 -3 -12 -14Z"/><circle class="s m" cx="-11" cy="-21" r="6"/><path class="k" d="M-16.5 -22.5L-23 -20.5L-16.5 -19Z"/><circle class="k" cx="-12.5" cy="-22" r="1.2"/><path class="g" d="M-2 -14q7 3 12 -2"/></g>`;
  s+=`<path class="ln" d="M985 18q6-6 12 0q6-6 12 0M1030 30q4-4 8 0q4-4 8 0"/>`;
  s+=`<g transform="translate(190 ${y(190).toFixed(1)})"><path class="ln" d="M0 0V-12"/><path class="s l" d="M0 -12C-4 -20 -2 -28 0 -32C2 -28 4 -20 0 -12Z"/></g>`;
  return s+`</svg>`;
}
document.querySelectorAll(".vine").forEach(v=>v.innerHTML=vineSVG());
