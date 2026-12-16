/* R.B Memorial Trust — Page router, menus, forms and copy buttons. */
/* Router */
const pages=[...document.querySelectorAll(".page")];
function route(){let key=(location.hash||"#home").slice(1);if(!document.querySelector(`[data-page="${key}"]`))key="home";
  pages.forEach(p=>p.hidden=p.dataset.page!==key);
  document.querySelectorAll("nav.main a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+key));
  closeMenus();$("#nav").classList.remove("show");$("#menuToggle").setAttribute("aria-expanded","false");window.scrollTo(0,0);}
function closeMenus(){document.querySelectorAll(".grp.open").forEach(g=>g.classList.remove("open"));}
window.addEventListener("hashchange",route);
document.querySelectorAll(".grp>button").forEach(b=>b.addEventListener("click",e=>{const g=b.parentElement,was=g.classList.contains("open");closeMenus();if(!was)g.classList.add("open");e.stopPropagation();}));
document.addEventListener("click",e=>{if(!e.target.closest(".grp"))closeMenus();const a=e.target.closest("[data-enquiry]");if(a)$("#cf-type").value=a.dataset.enquiry;});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenus();});
$("#menuToggle").addEventListener("click",()=>{const s=$("#nav").classList.toggle("show");$("#menuToggle").setAttribute("aria-expanded",s);});
$("#copyAcct").addEventListener("click",async()=>{const t=$("#acctNo").textContent.trim(),b=$("#copyAcct");try{await navigator.clipboard.writeText(t);b.textContent="Copied";}catch{const r=document.createRange();r.selectNodeContents($("#acctNo"));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent="Selected, press Ctrl+C";}setTimeout(()=>b.textContent="Copy account number",2000);});
$("#copyUpi").addEventListener("click",async()=>{const t=$("#upi").textContent.trim(),b=$("#copyUpi");try{await navigator.clipboard.writeText(t);b.textContent="Copied";}catch{const r=document.createRange();r.selectNodeContents($("#upi"));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="Selected, press Ctrl+C";}setTimeout(()=>b.textContent="Copy UPI ID",2000);});
$("#contactForm").addEventListener("submit",e=>{e.preventDefault();const m=$("#formMsg");m.hidden=false;
  if(!$("#cf-name").value.trim()||!$("#cf-email").value.includes("@")||!$("#cf-msg").value.trim()){m.className="note";m.textContent="Please add your name, a valid email and a message.";return;}
  m.className="ok";m.textContent="Preview only: this form is not yet connected. On the live site it will send your enquiry to the Trust's email.";});
route();
