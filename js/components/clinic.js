/* R.B Memorial Trust — Monthly Thursday clinic schedule. */
/* Monthly clinic: nth Thursday */
const CLINICS=[{n:1,name:"Gynaecology &amp; Obstetrics",doc:"Dr. Rupa Singh &amp; Dr. Amit Kumar",who:"Women's health, pregnancy care"},{n:2,name:"Orthopaedics",doc:"Dr. Pankaj Kumar",who:"Bone, joint and back problems"},{n:3,name:"Dental &amp; Eye Care",doc:"Dr. Arun Kumar (Dentist) &amp; Dr. Santosh Kumar (Optometrist)",who:"Teeth, gums and vision"},{n:4,name:"Physician &amp; Geriatric Clinic",doc:"Dr. (Major) Chandra Mohan, General Physician",who:"General illness and elderly care"}];
const ord=["1st","2nd","3rd","4th"];
function nthThursday(y,m,n){const d=new Date(y,m,1);return new Date(y,m,1+((4-d.getDay()+7)%7)+7*(n-1));}
function upcoming(count){const now=new Date();now.setHours(0,0,0,0);const out=[];for(let i=0;i<4;i++)CLINICS.forEach(c=>{const d=nthThursday(now.getFullYear(),now.getMonth()+i,c.n);if(d>=now)out.push({d,c});});return out.sort((a,b)=>a.d-b.d).slice(0,count);}
const dfmt=d=>d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
$("#clinicWeeks").innerHTML=CLINICS.map(c=>`<div class="clinic"><span class="wk">${ord[c.n-1]} Thursday</span><h3>${c.name}</h3><p>${c.doc}</p><p>${c.who}</p></div>`).join("");
$("#nextClinics").innerHTML=upcoming(6).map(({d,c})=>`<tr><td style="white-space:nowrap">${dfmt(d)}</td><td>${c.name}</td><td>${c.doc}</td></tr>`).join("");
$("#homeClinics").innerHTML=upcoming(4).map(({d,c})=>`<tr><td style="white-space:nowrap"><strong>${dfmt(d)}</strong></td><td>${c.name}</td></tr>`).join("");
