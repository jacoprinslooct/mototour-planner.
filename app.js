const $=id=>document.getElementById(id), KEY="mtp-planner-v1";
const defaults=["Check travel documents and permits","Confirm accommodation bookings","Check vehicle servicing arrangements","Prepare protective clothing and personal equipment","Save copies of bookings and important contacts","Share the trip plan with a trusted person"];
let data={trip:"",dates:"",overview:"",days:[],checks:defaults.map(text=>({text,done:false})),contacts:""};
try{data={...data,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{}
function persist(){localStorage.setItem(KEY,JSON.stringify(data));$("status").textContent="SAVED"}
function render(){ $("trip").value=data.trip;$("dates").value=data.dates;$("overview").value=data.overview;$("contacts").value=data.contacts;
$("days").replaceChildren();data.days.forEach((d,i)=>{const el=document.createElement("div");el.className="entry";const b=document.createElement("b");b.textContent=d.title;const p=document.createElement("p");p.textContent=d.notes;const rm=document.createElement("button");rm.className="remove";rm.textContent="Remove";rm.onclick=()=>{data.days.splice(i,1);persist();render()};el.append(b,p,rm);$("days").append(el)});
$("checks").replaceChildren();data.checks.forEach((c,i)=>{const label=document.createElement("label");label.className="check"+(c.done?" done":"");const box=document.createElement("input");box.type="checkbox";box.checked=c.done;box.onchange=()=>{data.checks[i].done=box.checked;persist();render()};const span=document.createElement("span");span.textContent=c.text;label.append(box,span);$("checks").append(label)})}
$("save").onclick=()=>{data.trip=$("trip").value;data.dates=$("dates").value;data.overview=$("overview").value;persist()};
$("addday").onclick=()=>{const title=$("daytitle").value.trim();if(!title)return alert("Enter a day or stop title.");data.days.push({title,notes:$("daynotes").value.trim()});$("daytitle").value="";$("daynotes").value="";persist();render()};
$("addcheck").onclick=()=>{const text=$("customcheck").value.trim();if(!text)return;data.checks.push({text,done:false});$("customcheck").value="";persist();render()};
$("savecontacts").onclick=()=>{data.contacts=$("contacts").value;persist()};
render();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));