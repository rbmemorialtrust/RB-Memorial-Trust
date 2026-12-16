/* R.B Memorial Trust — Stories of Ratan Babu with theme filter. */
/* Stories of Ratan Babu */
const THEME={nature:"Nature",animals:"Animals",music:"Music",service:"Service & family"};
const RB_STORIES=[
 ["nature","A memory of nature","a favourite place, a tree or garden he cared for, or a walk he loved."],
 ["nature","What nature meant to him","something he said or taught others about the natural world."],
 ["animals","An animal he cared for","a cow, dog, bird or other animal he looked after or helped."],
 ["animals","Kindness to every creature","how he treated animals at home or in the village."],
 ["music","An evening of music","a bhajan, kirtan or gathering where he played or sang."],
 ["music","His favourite instrument","which instrument he loved most, and how he learnt to play it."],
 ["service","A patient he helped","a villager he cared for during his years in the Health Department."],
 ["service","A lesson for the family","something he taught his children or grandchildren."]];
$("#rbStories").innerHTML=RB_STORIES.map(([t,h,p])=>`<article class="card story s-${t}" data-t="${t}"><span class="th">${IC[t]}${THEME[t]}</span><h3>${ph(h)}</h3><p>${ph("Story to come: "+p)}</p><p class="who">Shared by ${ph("name, relation to Ratan Babu")}</p></article>`).join("");
$("#storyFilter").innerHTML=`<button type="button" class="chip" data-f="all" aria-pressed="true">All stories</button>`+Object.entries(THEME).map(([k,v])=>`<button type="button" class="chip" data-f="${k}" aria-pressed="false">${IC[k]}${v}</button>`).join("");
$("#storyFilter").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;const f=b.dataset.f;
  document.querySelectorAll("#storyFilter .chip").forEach(c=>c.setAttribute("aria-pressed",c===b));
  document.querySelectorAll("#rbStories .story").forEach(s=>s.hidden=!(f==="all"||s.dataset.t===f));});
