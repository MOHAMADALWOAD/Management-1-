// إعدادات مشروع Firebase
const CONFIG = {
  apiKey: "AIzaSyDxxm_62EJRu_hvI7Y1_y1ytvHvy63GBCk",
  authDomain: "administration-9ff5b.firebaseapp.com",
  projectId: "administration-9ff5b",
  appId: "1:611985182169:web:26bcfadf5c16e26e359dc8"
};

if (!firebase.apps.length) firebase.initializeApp(CONFIG);

const auth = firebase.auth();
const db = firebase.firestore();

const $ = id => document.getElementById(id);

const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
  "&#" + c.charCodeAt(0) + ";"
);

const money = n =>
  Number(n || 0).toLocaleString("en") + " ج.س";

const show = id =>
  document.querySelectorAll("main>section").forEach(s =>
    s.hidden = s.id !== id
  );

function toast(t) {
  $("toast").textContent = t;
  $("toast").hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => $("toast").hidden = true, 3500);
}

const fail = e => toast("لم تتم العملية: " + (e?.message || "حدث خطأ غير متوقع"));

document.head.insertAdjacentHTML("beforeend", `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root {
  color-scheme: dark;
  --bg: #091710;
  --surface: #10251a;
  --surface-2: #152d20;
  --surface-3: #1b3828;
  --ink: #f0f7f1;
  --muted: #a9bdb0;
  --green: #08734d;
  --green-2: #0d9462;
  --gold: #e7bd45;
  --line: rgba(190, 218, 198, .15);
  --shadow: 0 18px 50px rgba(0,0,0,.22);
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { min-height: 100%; background: var(--bg); }
body {
  margin: 0;
  min-height: 100vh;
  font-family: Alexandria, Tahoma, sans-serif;
  color: var(--ink);
  background:
    radial-gradient(ellipse at 85% -10%, rgba(13,148,98,.18), transparent 38%),
    radial-gradient(ellipse at 0% 35%, rgba(231,189,69,.055), transparent 32%),
    var(--bg);
  line-height: 1.75;
}
button, input, select { font: inherit; }
header {
  position: sticky;
  top: 0;
  z-index: 20;
  min-height: 76px;
  padding: 12px clamp(16px, 4vw, 48px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  color: #fff;
  background: rgba(9, 35, 23, .94);
  border-bottom: 1px solid rgba(231,189,69,.75);
  box-shadow: 0 8px 28px rgba(0,0,0,.16);
  backdrop-filter: blur(14px);
}
header > b {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  font-size: clamp(16px, 2.2vw, 21px);
  font-weight: 800;
  letter-spacing: -.5px;
}
header > b::before {
  content: "م";
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  color: #10251a;
  background: linear-gradient(145deg, #f4d777, var(--gold));
  border-radius: 13px;
  font-size: 22px;
  box-shadow: 0 5px 18px rgba(231,189,69,.2);
}
header span { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
main {
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: clamp(18px, 3vw, 34px) clamp(14px, 3vw, 30px) 48px;
}
.box {
  position: relative;
  padding: clamp(18px, 2.5vw, 27px);
  margin: 0 0 18px;
  overflow: hidden;
  background: linear-gradient(145deg, rgba(23,49,34,.97), rgba(15,36,25,.98));
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: var(--shadow);
  overflow-wrap: anywhere;
}
h2, h3 { margin: 0 0 12px; line-height: 1.45; letter-spacing: -.4px; }
h2 { font-size: clamp(22px, 3vw, 30px); font-weight: 800; }
h3 { font-size: 18px; font-weight: 700; }
p { color: var(--muted); margin: 8px 0 16px; }
button {
  min-height: 44px;
  padding: 10px 18px;
  margin: 4px 0;
  border: 1px solid transparent;
  border-radius: 12px;
  color: white;
  background: linear-gradient(135deg, var(--green-2), var(--green));
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 7px 18px rgba(0,115,77,.16);
  transition: transform .18s ease, filter .18s ease, box-shadow .18s ease;
}
button:hover { filter: brightness(1.1); transform: translateY(-1px); box-shadow: 0 10px 22px rgba(0,115,77,.22); }
button:active { transform: translateY(0); }
button:focus-visible, input:focus-visible, select:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 3px;
}
button.alt {
  color: #172619;
  background: linear-gradient(135deg, #f1d16b, var(--gold));
  box-shadow: 0 7px 18px rgba(231,189,69,.12);
}
input, select {
  width: 100%;
  min-height: 48px;
  padding: 11px 14px;
  margin: 6px 0 12px;
  color: var(--ink);
  background: rgba(5,19,12,.45);
  border: 1px solid rgba(190,218,198,.2);
  border-radius: 12px;
  outline: none;
  transition: border-color .18s ease, background .18s ease;
}
input::placeholder { color: #82998a; }
input:focus, select:focus { border-color: var(--green-2); background: rgba(5,19,12,.68); }
input[type="file"] { padding: 10px; }
label { display: block; color: #d7e6db; font-size: 14px; font-weight: 600; }
hr { border: 0; border-top: 1px solid var(--line); margin: 22px 0; }
.auth-card, .subscription-card, .settings-card { max-width: 760px; margin: 26px auto; }
.auth-card::before, .subscription-card::before {
  content: "";
  display: block;
  height: 4px;
  margin: calc(clamp(18px, 2.5vw, 27px) * -1) calc(clamp(18px, 2.5vw, 27px) * -1) 22px;
  background: linear-gradient(90deg, transparent, var(--gold), var(--green-2), transparent);
}
.auth-card { padding: clamp(22px, 4vw, 38px); }
.auth-card h2 { font-size: clamp(25px, 4vw, 34px); }
.auth-card button { min-width: 130px; }
.subscription-card { padding: clamp(20px, 4vw, 38px); }
.subscription-card h2 { font-size: clamp(25px, 4vw, 34px); }
#plans { margin: 18px 0 28px; }
#plans .row {
  align-items: center;
  padding: 17px 4px;
  border-top: 1px dashed var(--line);
}
#plans .row b:first-child { font-size: 17px; }
#plans .row b:nth-child(2) { color: #f2d46f; font-size: 18px; }
#plans button { min-width: 132px; }
#trialMsg {
  padding: 12px 15px;
  color: #f3d875;
  background: rgba(231,189,69,.09);
  border: 1px solid rgba(231,189,69,.2);
  border-radius: 12px;
}
.dashboard { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.dashboard-heading {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 6px 2px 2px;
}
.dashboard-heading h2 { margin: 2px 0; font-size: clamp(25px, 3vw, 34px); }
.dashboard-heading p { margin: 0; }
.eyebrow { color: var(--gold); font-size: 12px; font-weight: 700; letter-spacing: .5px; }
.live-badge {
  padding: 7px 12px;
  color: #a9e8c4;
  background: rgba(13,148,98,.12);
  border: 1px solid rgba(13,148,98,.28);
  border-radius: 30px;
  white-space: nowrap;
  font-size: 12px;
}
.stats {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 0 0 2px;
}
.stats div {
  position: relative;
  min-width: 0;
  padding: 17px;
  color: var(--muted);
  background: linear-gradient(145deg, #1a3a29, #122b1e);
  border: 1px solid rgba(231,189,69,.16);
  border-radius: 17px;
  font-size: 13px;
}
.stats div::after {
  content: "";
  position: absolute;
  inset-inline-start: 0;
  top: 16px;
  bottom: 16px;
  width: 3px;
  border-radius: 4px;
  background: var(--gold);
}
.stats b { display: block; margin-top: 5px; color: var(--ink); font-size: clamp(16px, 2vw, 22px); }
.dashboard > .box { margin: 0; }
.dashboard > .box:nth-of-type(3) { grid-column: 1 / -1; }
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 2px;
  flex-wrap: wrap;
  border-top: 1px dashed var(--line);
}
.row.warning { color: #f4d77a; }
#toast {
  position: fixed;
  z-index: 50;
  bottom: 18px;
  inset-inline: 16px;
  width: min(560px, calc(100% - 32px));
  margin-inline: auto;
  padding: 13px 18px;
  color: #fff;
  background: #183b29;
  border: 1px solid rgba(231,189,69,.45);
  border-radius: 14px;
  box-shadow: 0 14px 40px rgba(0,0,0,.35);
}
#ocrReview { margin-top: 14px; }
.ocrrow { padding: 13px; margin: 10px 0; background: rgba(4,18,11,.35); border: 1px solid var(--line); border-radius: 14px; }
.ocrrow small { color: var(--muted); }
#securityStatus, #ocrStatus { color: #b9e5c8; }
@media (max-width: 760px) {
  header { min-height: 66px; padding: 10px 14px; }
  header > b { font-size: 15px; }
  header > b::before { width: 34px; height: 34px; border-radius: 11px; }
  header span { gap: 5px; }
  header button { min-height: 38px; padding: 7px 10px; font-size: 12px; }
  main { padding: 17px 12px 34px; }
  .dashboard { grid-template-columns: 1fr; gap: 13px; }
  .dashboard-heading, .stats { grid-column: 1; }
  .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
  .stats div { padding: 13px; }
  .dashboard > .box:nth-of-type(3) { grid-column: 1; }
  .box { border-radius: 17px; }
  #plans .row { display: grid; grid-template-columns: 1fr auto; gap: 7px 12px; }
  #plans .row button { grid-column: 1 / -1; width: 100%; }
}
@media (max-width: 390px) {
  header { align-items: flex-start; }
  header span { width: 100%; }
  header span button { flex: 1; }
  .dashboard-heading { align-items: flex-start; flex-direction: column; }
  .live-badge { align-self: flex-start; }
}

/* تحسينات تفاعلية وإتاحة */
button:disabled { opacity: .55; cursor: not-allowed; transform: none; box-shadow: none; }
.plan-row.selected { background: rgba(13,148,98,.10); border-radius: 13px; padding-inline: 12px !important; }
#plans button.chosen { color: #10251a; background: linear-gradient(135deg,#f1d16b,var(--gold)); }
.muted-note { font-size: 12px; }
#list .row, #alerts .row, #top .row { min-height: 48px; }
@media (prefers-reduced-motion: reduce) { *,*::before,*::after { scroll-behavior: auto !important; transition: none !important; animation: none !important; } }

/* V3 visual refinement: compact hierarchy, consistent surfaces and mobile spacing */
:root {
  --bg: #0b1912;
  --surface: #14291d;
  --surface-2: #193324;
  --ink: #f4f7f2;
  --muted: #b4c2b7;
  --green: #08744d;
  --green-2: #0b8759;
  --gold: #e9c653;
  --line: rgba(196, 216, 199, .17);
  --shadow: 0 12px 32px rgba(0,0,0,.18);
}
body {
  background: radial-gradient(ellipse at 50% -18%, rgba(15,120,78,.17), transparent 48%), var(--bg);
  line-height: 1.65;
}
header {
  min-height: 68px;
  padding: 10px clamp(14px, 4vw, 42px);
  background: rgba(8, 48, 31, .96);
  border-bottom: 3px solid var(--gold);
}
header > b { font-size: clamp(15px, 2vw, 19px); }
header > b::before {
  width: 38px; height: 38px; border-radius: 12px;
  font-size: 20px;
  background: linear-gradient(145deg, #f6df89, #e5bd43);
}
header span button {
  min-height: 39px;
  padding: 7px 14px;
  border-radius: 10px;
  font-size: 13px;
}
main { width: min(1000px, 100%); padding-top: 24px; }
.box {
  padding: clamp(17px, 2.2vw, 23px);
  margin-bottom: 15px;
  border-radius: 18px;
  background: linear-gradient(145deg, rgba(24,52,36,.98), rgba(16,39,26,.98));
  border-color: rgba(190,218,198,.16);
  box-shadow: 0 10px 28px rgba(0,0,0,.14);
}
h2 { font-size: clamp(21px, 2.6vw, 28px); }
h3 { font-size: 17px; margin-bottom: 9px; }
p { font-size: 14px; line-height: 1.85; }
button {
  min-height: 42px;
  padding: 9px 15px;
  border-radius: 10px;
  font-size: 14px;
  box-shadow: none;
}
button:hover { box-shadow: 0 6px 15px rgba(0,115,77,.18); }
button.alt { color: #142318; }
input, select {
  min-height: 45px;
  margin: 5px 0 10px;
  padding: 10px 13px;
  border-radius: 10px;
  font-size: 14px;
}
.dashboard { gap: 14px; }
.dashboard-heading {
  position: relative;
  grid-column: 1 / -1;
  padding: 20px 22px;
  border: 1px solid var(--line);
  border-inline-start: 4px solid var(--gold);
  border-radius: 18px;
  background: linear-gradient(115deg, rgba(23,57,38,.95), rgba(13,37,25,.94));
  box-shadow: var(--shadow);
}
.dashboard-heading h2 { margin: 3px 0 2px; font-size: clamp(24px, 3vw, 31px); }
.dashboard-heading p { margin: 0; font-size: 14px; }
.eyebrow { font-size: 12px; }
.live-badge { font-size: 11px; padding: 6px 10px; }
.stats { gap: 11px; }
.stats div {
  padding: 14px 16px;
  border-radius: 15px;
  background: linear-gradient(145deg, #1b3b2a, #142d20);
  border-color: rgba(231,189,69,.14);
  font-size: 12px;
  line-height: 1.7;
}
.stats div::after { top: 13px; bottom: 13px; width: 3px; }
.stats b { margin-top: 4px; font-size: clamp(16px, 1.8vw, 20px); }
.dashboard > .box { min-width: 0; }
.dashboard > .box h3 { color: #f0f4ed; }
.dashboard > .box:nth-of-type(3) { grid-column: 1 / -1; }
#list .row, #alerts .row, #top .row, #plans .row { padding: 11px 2px; }
.auth-card, .subscription-card, .settings-card { max-width: 700px; }
.auth-card, .subscription-card { margin-top: 20px; }
#plans .row b:first-child { font-size: 15px; }
#plans .row b:nth-child(2) { font-size: 16px; }
#toast { font-size: 13px; }
@media (max-width: 760px) {
  main { padding: 16px 12px 30px; }
  .dashboard { gap: 12px; }
  .dashboard-heading { padding: 17px; }
  .stats { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 9px; }
  .stats div { padding: 12px 13px; }
  .dashboard > .box:nth-of-type(3) { grid-column: 1; }
  .box { border-radius: 16px; }
}
@media (max-width: 430px) {
  header { align-items: center; }
  header span { width: auto; }
  header span button { min-height: 35px; padding: 6px 9px; font-size: 11px; }
  .dashboard-heading { gap: 10px; }
  .dashboard-heading h2 { font-size: 24px; }
  .stats div { font-size: 11px; }
  .stats b { font-size: 16px; }
}

</style>
`);
