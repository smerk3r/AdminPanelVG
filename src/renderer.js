const users = [
  { id: "VG-0001", username: "owner", role: "OWNER", number: "VG-104827" },
  { id: "VG-0002", username: "pixelcat", role: "USER", number: "VG-209451" },
  { id: "VG-0003", username: "craftfox", role: "USER", number: "" },
  { id: "VG-0004", username: "nightowl", role: "USER", number: "" }
];
const logs = [];
const $ = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function log(action,result="Успешно"){logs.unshift({time:new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}),action,result})}
function renderUsers(filter=""){
  const list=users.filter(u=>(u.username+" "+u.id).toLowerCase().includes(filter.toLowerCase()));
  $("users-table").innerHTML=list.map(u=>`<tr><td><div class="user-cell"><div class="mini-avatar">${escapeHtml(u.username[0].toUpperCase())}</div><div><b>${escapeHtml(u.username)}</b><small>Аккаунт VibeGram</small></div></div></td><td>${escapeHtml(u.id)}</td><td><span class="role-badge ${u.role==="OWNER"?"owner":""}">${escapeHtml(u.role)}</span></td><td>${u.number?escapeHtml(u.number):'<span class="muted">Не назначен</span>'}</td><td><span class="status">● Активен</span></td></tr>`).join("")||'<tr><td colspan="5">Ничего не найдено</td></tr>';
  $("stat-users").textContent=users.length;
  $("stat-numbers").textContent=users.filter(u=>u.number).length;
}
function renderSelect(){
  $("assign-user").innerHTML=users.map(u=>`<option value="${escapeHtml(u.id)}">${escapeHtml(u.username)} — ${escapeHtml(u.role)}</option>`).join("");
}
function renderNumbers(){
  $("numbers-table").innerHTML=users.filter(u=>u.number).map(u=>`<tr><td><b>${escapeHtml(u.number)}</b></td><td>${escapeHtml(u.username)}</td><td>Демо-сессия</td><td><button class="revoke-btn" data-revoke="${escapeHtml(u.id)}">Отозвать</button></td></tr>`).join("")||'<tr><td colspan="4">Пока нет назначенных номеров</td></tr>';
  $("numbers-table").querySelectorAll("[data-revoke]").forEach(btn=>btn.addEventListener("click",()=>revokeNumber(btn.dataset.revoke)));
}
function renderLogs(){
  $("logs-table").innerHTML=logs.map(l=>`<tr><td>${escapeHtml(l.time)}</td><td>Владелец</td><td>${escapeHtml(l.action)}</td><td><span class="status">● ${escapeHtml(l.result)}</span></td></tr>`).join("")||'<tr><td colspan="4">Действий пока нет</td></tr>';
}
function navigate(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  $("page-"+page).classList.add("active");
  $("page-title").textContent=({overview:"Обзор",accounts:"Аккаунты",numbers:"Виртуальные номера",admins:"Администраторы",logs:"Журнал действий"})[page];
  if(page==="logs")renderLogs();
}
function generateNumber(){return "VG-"+String(Math.floor(100000+Math.random()*900000))}
function assignNumber(){
  const user=users.find(u=>u.id===$("assign-user").value);
  const number=$("number-value").value.trim().toUpperCase();
  if(!user||!/^VG-[A-Z0-9-]{4,18}$/.test(number)){toast("Укажи корректный внутренний ID формата VG-123456");return}
  if(users.some(u=>u.number===number)){toast("Этот номер уже занят");return}
  user.number=number;
  log("Выдан номер "+number+" аккаунту "+user.username);
  $("number-value").value="";
  renderUsers($("user-search").value);renderNumbers();renderSelect();toast("Номер назначен в демо-данных");
}
function revokeNumber(id){
  const user=users.find(u=>u.id===id);if(!user||!user.number)return;
  const old=user.number;user.number="";log("Отозван номер "+old+" у "+user.username);
  renderUsers($("user-search").value);renderNumbers();renderSelect();toast("Номер отозван в демо-данных");
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
$("user-search").addEventListener("input",e=>renderUsers(e.target.value));
$("generate-number").addEventListener("click",()=>$("number-value").value=generateNumber());
$("assign-number").addEventListener("click",assignNumber);
renderUsers();renderSelect();renderNumbers();
if(window.vgDesktop?.getVersion)window.vgDesktop.getVersion().catch(()=>{});