/* R.B Memorial Trust — Shared helpers used by every script. */
const $=s=>document.querySelector(s);
/* Placeholder for details not yet available: always shows "Work in progress" */
const ph=t=>`<span class="ph">Work in progress</span>`;
const fmt=v=>v==null?"—":Number(v).toLocaleString("en-IN");
document.querySelectorAll("ul[data-list]").forEach(ul=>{ul.innerHTML=ul.dataset.list.split("|").map(i=>`<li>${i}</li>`).join("");});
