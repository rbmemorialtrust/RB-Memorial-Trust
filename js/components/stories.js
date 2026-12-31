/* R.B Memorial Trust — Stories of Ratan Babu with theme filter. */
/* Stories of Ratan Babu */
const THEME={wisdom:"Wisdom & values",nature:"Nature",animals:"Animals",music:"Music",service:"Service & family"};
const RB_STORIES=[
 ["nature","A memory of nature","a favourite place, a tree or garden he cared for, or a walk he loved."],
 ["nature","What nature meant to him","something he said or taught others about the natural world."],
 ["animals","An animal he cared for","a cow, dog, bird or other animal he looked after or helped."],
 ["animals","Kindness to every creature","how he treated animals at home or in the village."],
 ["music","An evening of music","a bhajan, kirtan or gathering where he played or sang."],
 ["music","His favourite instrument","which instrument he loved most, and how he learnt to play it."],
 ["service","A patient he helped","a villager he cared for during his years in the Health Department."],
 ["service","A lesson for the family","something he taught his children or grandchildren."]];
/* Stories received from family and friends: [theme, title, subtitle, paragraphs, shared by] */
const RB_SHARED=[
 ["wisdom","Remembering Shri Ram Ratan Singh","A life guided by wisdom, simplicity and values",[
  "Shri Ram Ratan Singh, Ratan Babu to all who knew him, lived simply and thought clearly. He approached life with reason and practical sense, valued deeds over words, and found meaning in the everyday moments that most people pass by.",
  "He loved nature and drew joy and calm from its beauty. Music was another lifelong passion that brought harmony and happiness to his days. He was also a keen reader with a deep interest in Indian scriptures, above all the Bhagavad Gita, and in other ancient Indian texts. His knowledge of these timeless teachings showed his curiosity, his depth of mind and his wish to understand life beyond its material side.",
  "What set him apart was the balance he kept between practical wisdom and spiritual understanding. He respected tradition yet stayed grounded in reality, taking lessons from ancient teachings and applying them to daily life.",
  "His life is a reminder that true wealth lies not in material success alone, but in knowledge, simplicity, compassion, closeness to nature and the values we leave behind.",
  "He is no longer with us, but his thoughts, interests and principles still inspire those who remember him. The Trust that bears his name is a tribute to his memory and an effort to carry his legacy forward, so that it continues to touch lives.",
  "He lives on in the values he cherished, the wisdom he shared and the memories he left behind."],
  "Abhinav Kumar, son of Anil Babu · Software engineer, Bengaluru"]];
$("#rbStories").innerHTML=RB_SHARED.map(([t,h,sub,ps,who])=>`<article class="card story story-full s-${t}" data-t="${t}"><span class="th">${IC[t]}${THEME[t]}</span><h3>${h}</h3><p class="sub">${sub}</p>${ps.map(p=>`<p>${p}</p>`).join("")}<p class="who">Shared by ${who}</p></article>`).join("")+RB_STORIES.map(([t,h,p])=>`<article class="card story s-${t}" data-t="${t}"><span class="th">${IC[t]}${THEME[t]}</span><h3>${ph(h)}</h3><p>${ph("Story to come: "+p)}</p><p class="who">Shared by ${ph("name, relation to Ratan Babu")}</p></article>`).join("");
$("#storyFilter").innerHTML=`<button type="button" class="chip" data-f="all" aria-pressed="true">All stories</button>`+Object.entries(THEME).map(([k,v])=>`<button type="button" class="chip" data-f="${k}" aria-pressed="false">${IC[k]}${v}</button>`).join("");
$("#storyFilter").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;const f=b.dataset.f;
  document.querySelectorAll("#storyFilter .chip").forEach(c=>c.setAttribute("aria-pressed",c===b));
  document.querySelectorAll("#rbStories .story").forEach(s=>s.hidden=!(f==="all"||s.dataset.t===f));});
