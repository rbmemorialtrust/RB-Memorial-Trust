/* R.B Memorial Trust — "Share a memory" form, and approved stories from the Google Sheet. */
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const val=id=>$(id).value.trim();
$("#memoryForm").addEventListener("submit",e=>{e.preventDefault();const m=$("#memoryMsg");m.hidden=false;
  if(!val("#mf-title")||!val("#mf-story")||!val("#mf-name")||!val("#mf-relation")||!val("#mf-email").includes("@")){m.className="note";m.textContent="Please add a title, your story, your name, how you knew Ratan Babu and a valid email.";return;}
  if(!$("#mf-consent").checked){m.className="note";m.textContent="Please tick the box to let the Trust publish your story.";return;}
  if($("#mf-website").value)return;
  const d={title:val("#mf-title"),theme:$("#mf-theme").value,story:val("#mf-story"),name:val("#mf-name"),relation:val("#mf-relation"),place:val("#mf-place"),phone:val("#mf-phone"),email:val("#mf-email"),consent:true};
  const btn=e.target.querySelector('button[type="submit"]');btn.disabled=true;btn.textContent="Sending…";m.className="note";m.textContent="Sending your story…";
  const mail=fetch(ENQUIRY_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({
    access_key:ENQUIRY_KEY,subject:`New story for review: "${d.title}" by ${d.name}`,from_name:"R.B Memorial Trust website",replyto:d.email,botcheck:false,
    "Story title":d.title,Theme:THEME[d.theme],Story:d.story,Name:d.name,"How they knew Ratan Babu":d.relation,Place:d.place||"Not given",Phone:d.phone||"Not given",Email:d.email,
    "Agreed to publication":"Yes",Next:STORIES_API?"Review the story in the Google Sheet. Edit it if needed, then type Yes in the Approved column to publish it.":"Reply to this email or send the approved story to the website team to publish it."})})
    .then(r=>r.json()).then(x=>{if(String(x.success)!=="true")throw new Error(x.message);});
  const sheet=STORIES_API?fetch(STORIES_API,{method:"POST",body:JSON.stringify(d)}):Promise.reject(new Error("no sheet"));
  Promise.allSettled([mail,sheet]).then(([a,b])=>{
    if(a.status==="fulfilled"||b.status==="fulfilled"){m.className="ok";m.textContent=`Thank you, ${d.name}. Your story has been sent to the Trust. Once it has been read and approved, it will appear on the Stories page.`;e.target.reset();}
    else{console.warn("Memory form:",a.reason,b.reason);m.className="note";
      const body=`Title: ${d.title}\nTheme: ${THEME[d.theme]}\nName: ${d.name}\nHow I knew Ratan Babu: ${d.relation}\nPlace: ${d.place}\nPhone: ${d.phone}\nEmail: ${d.email}\n\n${d.story}`;
      m.innerHTML=`Sorry, we couldn't send your story from this page. <a class="btn btn-leaf" style="margin-top:8px;display:inline-block" href="mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent("Story of Ratan Babu: "+d.title)}&body=${encodeURIComponent(body)}">Send it by email instead</a>`;}
  }).finally(()=>{btn.disabled=false;btn.textContent="Send my story";});
});
/* Approved stories from the Google Sheet appear after the stories written into the site. */
if(STORIES_API)fetch(STORIES_API).then(r=>r.json()).then(({stories})=>{if(!stories||!stories.length)return;
  const html=stories.map(s=>{const t=THEME[s.theme]?s.theme:"wisdom";
    const who=[s.name,s.relation,s.place].map(x=>String(x||"").trim()).filter(Boolean).map(esc).join(" · ");
    const ps=String(s.story||"").split(/\n\s*\n|\r\n\s*\r\n/).map(p=>p.trim()).filter(Boolean).map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("");
    return `<article class="card story story-full s-${t}" data-t="${t}"><span class="th">${IC[t]}${THEME[t]}</span><h3>${esc(s.title)}</h3>${ps}<p class="who">Shared by ${who}</p></article>`;}).join("");
  const firstPh=document.querySelector("#rbStories .story:not(.story-full)");
  firstPh?firstPh.insertAdjacentHTML("beforebegin",html):$("#rbStories").insertAdjacentHTML("beforeend",html);
  const f=document.querySelector('#storyFilter .chip[aria-pressed="true"]');if(f)f.click();
}).catch(err=>console.warn("Stories sheet:",err));
