const KEY="guildGloryHub.v1";
let state=load();
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{members:[],settings:{name:"My Guild",region:"India",description:""},reports:[]}}catch{return {members:[],settings:{name:"My Guild",region:"India",description:""},reports:[]}}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function num(n){return Number(n||0).toLocaleString("en-IN")}
function toast(s){let t=document.getElementById("toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function total(){return state.members.reduce((a,m)=>a+Number(m.glory||0),0)}
function render(){
 const sorted=[...state.members].sort((a,b)=>b.glory-a.glory);
 document.getElementById("totalGlory").textContent=num(total());
 document.getElementById("gloryStat").textContent=num(total());
 document.getElementById("memberCount").textContent=state.members.length;
 document.getElementById("topMember").textContent=sorted[0]?.name||"—";
 document.getElementById("topGlory").textContent=sorted[0]?num(sorted[0].glory)+" Glory":"No records yet";
 document.getElementById("leaderboard").innerHTML=sorted.map((m,i)=>`<tr><td>${i+1}</td><td>${esc(m.name)}</td><td>${esc(m.uid||"—")}</td><td>${num(m.glory)}</td><td>${esc(m.updated||"—")}</td></tr>`).join("");
 document.getElementById("emptyBoard").style.display=sorted.length?"none":"block";
 const q=(document.getElementById("memberSearch")?.value||"").toLowerCase();
 document.getElementById("memberRows").innerHTML=state.members.filter(m=>(m.name+" "+m.uid).toLowerCase().includes(q)).map(m=>`<tr><td>${esc(m.name)}</td><td>${esc(m.uid||"—")}</td><td>${num(m.glory)}</td><td><button class="action" data-edit="${esc(m.id)}">Edit</button><button class="action" data-delete="${esc(m.id)}">Delete</button></td></tr>`).join("");
 document.getElementById("guildName").value=state.settings.name||"";
 document.getElementById("guildRegion").value=state.settings.region||"";
 document.getElementById("guildDescription").value=state.settings.description||"";
 document.getElementById("reportContent").innerHTML=`Guild: <strong>${esc(state.settings.name||"My Guild")}</strong><br>Region: <strong>${esc(state.settings.region||"Not set")}</strong><br>Registered members: <strong>${state.members.length}</strong><br>Total recorded Glory: <strong>${num(total())}</strong><br>Top member: <strong>${esc(sorted[0]?.name||"—")}</strong>`;
 document.getElementById("reportHistory").innerHTML=state.reports.length?state.reports.map(r=>`<p>• ${esc(r.date)} — ${num(r.members)} members, ${num(r.glory)} Glory</p>`).join(""):"No reports generated yet.";
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelectorAll(".panel").forEach(p=>p.classList.add("hidden"));document.getElementById(b.dataset.tab).classList.remove("hidden")}));
function showMembers(){document.querySelector('[data-tab="members"]').click();document.getElementById("playerName").focus()}
document.getElementById("addQuick").onclick=showMembers;
document.getElementById("memberForm").addEventListener("submit",e=>{e.preventDefault();let name=document.getElementById("playerName").value.trim(),uid=document.getElementById("playerUid").value.trim(),glory=Number(document.getElementById("playerGlory").value);if(!name||!Number.isFinite(glory)||glory<0)return;let existing=uid?state.members.find(m=>m.uid===uid):state.members.find(m=>m.name.toLowerCase()===name.toLowerCase());let stamp=new Date().toLocaleString();if(existing){existing.name=name;existing.uid=uid;existing.glory=glory;existing.updated=stamp}else state.members.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name,uid,glory,updated:stamp});e.target.reset();save();toast("Member saved")});
document.getElementById("memberRows").addEventListener("click",e=>{let id=e.target.dataset.edit||e.target.dataset.delete;if(!id)return;let m=state.members.find(x=>x.id===id);if(e.target.dataset.delete){if(confirm("Delete "+m.name+" from this dashboard?")){state.members=state.members.filter(x=>x.id!==id);save();toast("Member deleted")}}else{document.getElementById("playerName").value=m.name;document.getElementById("playerUid").value=m.uid;document.getElementById("playerGlory").value=m.glory;showMembers();toast("Edit the values and save to update") }});
document.getElementById("memberSearch").addEventListener("input",render);
document.getElementById("settingsForm").addEventListener("submit",e=>{e.preventDefault();state.settings={name:document.getElementById("guildName").value.trim(),region:document.getElementById("guildRegion").value.trim(),description:document.getElementById("guildDescription").value.trim()};save();toast("Guild settings saved")});
document.getElementById("makeReport").onclick=()=>{state.reports.unshift({date:new Date().toLocaleString(),members:state.members.length,glory:total()});state.reports=state.reports.slice(0,20);save();toast("Report generated")};
document.getElementById("exportCsv").onclick=()=>{let rows=[["Rank","Player","UID","Glory","Last updated"],...[...state.members].sort((a,b)=>b.glory-a.glory).map((m,i)=>[i+1,m.name,m.uid,m.glory,m.updated])];let csv=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\n");let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="guild-glory-leaderboard.csv";a.click();URL.revokeObjectURL(a.href)};
document.getElementById("clearData").onclick=()=>{if(confirm("Clear all members, reports and guild settings from this browser?")){localStorage.removeItem(KEY);state=load();render();toast("Dashboard data cleared")}};
render();