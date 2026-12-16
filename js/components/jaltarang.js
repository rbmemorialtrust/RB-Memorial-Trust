/* R.B Memorial Trust — Playable jal tarang (sound made in the browser). */
/* Jal tarang: tuned bowls, synthesized in the browser */
let AC=null;
function audio(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();}if(AC.state==="suspended")AC.resume();return AC;}
function ring(f){const ac=audio();if(!ac)return;const t=ac.currentTime+.01,out=ac.createGain();
  out.gain.setValueAtTime(.0001,t);out.gain.exponentialRampToValueAtTime(.26,t+.008);out.gain.exponentialRampToValueAtTime(.0001,t+2.4);out.connect(ac.destination);
  [[1,1],[2.01,.16],[2.76,.2],[5.4,.05]].forEach(([m,a])=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=f*m;g.gain.value=a;o.connect(g);g.connect(out);o.start(t);o.stop(t+2.5);});}
const SA=523.25,RATIO=[1,9/8,5/4,4/3,3/2,5/3,15/8,2],SWARA=["Sa","Re","Ga","Ma","Pa","Dha","Ni","Sa'"];
document.querySelectorAll("[data-jt]").forEach(root=>{
  const wrap=root.querySelector(".jt-bowls");
  wrap.innerHTML=SWARA.map((s,i)=>{const L=(22+i*3.4).toFixed(1);return `<button type="button" class="bowl" data-i="${i}" aria-label="Play ${s}"><svg viewBox="0 0 60 56" aria-hidden="true">${bowl(30,16,26,50,L)}<ellipse class="rip" cx="30" cy="${L}" rx="16" ry="3"/></svg><small>${s}</small></button>`;}).join("");
  const hit=i=>{const b=wrap.children[i];b.classList.remove("hit");void b.offsetWidth;b.classList.add("hit");ring(SA*RATIO[i]);};
  wrap.addEventListener("click",e=>{const b=e.target.closest(".bowl");if(b)hit(+b.dataset.i);});
  const play=root.querySelector("[data-jt-play]");
  play.addEventListener("click",()=>{audio();play.disabled=true;const seq=[0,1,2,3,4,5,6,7,6,5,4,3,2,1,0];seq.forEach((n,k)=>setTimeout(()=>hit(n),k*320));setTimeout(()=>play.disabled=false,seq.length*320+400);});
});
