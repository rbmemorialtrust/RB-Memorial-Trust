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
  if($("#cf-website").value)return; /* spam trap: real visitors never fill this hidden field */
  const btn=e.target.querySelector('button[type="submit"]'),type=$("#cf-type").value,name=$("#cf-name").value.trim();
  btn.disabled=true;btn.textContent="Sending…";m.className="note";m.textContent="Sending your enquiry…";
  fetch(ENQUIRY_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({
    access_key:ENQUIRY_KEY,subject:`Website enquiry: ${type} from ${name}`,from_name:"R.B Memorial Trust website",replyto:$("#cf-email").value.trim(),botcheck:false,
    "Enquiry type":type,Name:name,Phone:$("#cf-phone").value.trim()||"Not given",Email:$("#cf-email").value.trim(),Message:$("#cf-msg").value.trim()})})
  .then(r=>r.json().then(d=>({ok:r.ok,d})))
  .then(({ok,d})=>{if(!ok||String(d.success)!=="true"){console.warn("Enquiry form:",d);throw new Error(d.message||"failed");}
    m.className="ok";m.textContent=`Thank you, ${name}. Your enquiry has been sent to the Trust. We will reply to you by email soon.`;e.target.reset();})
  .catch(err=>{console.warn("Enquiry form:",err);m.className="note";
    const subj=`Website enquiry: ${type} from ${name}`,body=`Enquiry type: ${type}\nName: ${name}\nPhone: ${$("#cf-phone").value.trim()||"Not given"}\nEmail: ${$("#cf-email").value.trim()}\n\n${$("#cf-msg").value.trim()}`;
    m.innerHTML=`Sorry, we couldn't send your enquiry from this page. <a class="btn btn-leaf" style="margin-top:8px;display:inline-block" href="mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}">Send it by email instead</a><br><small>This opens your email app with your enquiry already filled in, addressed to ${ENQUIRY_EMAIL}.</small>`;})
  .finally(()=>{btn.disabled=false;btn.textContent="Send enquiry";});});
route();
