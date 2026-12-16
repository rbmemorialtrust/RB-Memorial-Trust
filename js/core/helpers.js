/* R.B Memorial Trust — Shared helpers used by every script. */
const $=s=>document.querySelector(s);
const ph=t=>`<span class="ph">${t}</span>`;
const fmt=v=>v==null?"—":Number(v).toLocaleString("en-IN");
document.querySelectorAll("ul[data-list]").forEach(ul=>{ul.innerHTML=ul.dataset.list.split("|").map(i=>`<li>${i}</li>`).join("");});
