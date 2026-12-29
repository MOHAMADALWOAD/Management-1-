// إعدادات مشروع Firebase
const CONFIG = {
  apiKey: "AIzaSyDxxm_62EJRu_hvI7Y1_y1ytvHvy63GBCk",
  authDomain: "administration-9ff5b.firebaseapp.com",
  projectId: "administration-9ff5b",
  appId: "1:611985182169:web:26bcfadf5c16e26e359dc8"
};

firebase.initializeApp(CONFIG);

const auth = firebase.auth();
const db = firebase.firestore();

const $ = id => document.getElementById(id);

const esc = s =>
  String(s ?? "").replace(/[&<>"']/g, c =>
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
  setTimeout(() => $("toast").hidden = true, 3500);
}

const fail = e => toast("لم تتم العملية: " + e.message);

document.head.insertAdjacentHTML("beforeend", `
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;700&display=swap" rel="stylesheet">

<style>
:root {
  color-scheme: light;
  --bg: #eef3ef;
  --card: #fff;
  --ink: #13261d;
  --green: #0b6b45;
  --tag: #ffd43b;
  --line: #c9d8cd;
}

@media(prefers-color-scheme:dark) {
  :root {
    color-scheme: dark;
    --bg: #0f1a14;
    --card: #18271e;
    --ink: #eaf4ed;
    --line: #31473a;
  }
}

* {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

body {
  margin: 0;
  font-family: Alexandria, Tahoma, sans-serif;
  background: var(--bg);
  color: var(--ink);
}

header {
  background: var(--green);
  color: #fff;
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 6px solid var(--tag);
}

main {
  max-width: 640px;
  margin: auto;
  padding: 14px;
}

.box {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 12px;
  overflow-wrap: anywhere;
}

h2, h3 {
  margin: 4px 0 10px;
}

input, select {
  width: 100%;
  padding: 11px;
  margin: 5px 0;
  border: 1px solid var(--line);
  border-radius: 8px;
  font: inherit;
  background: var(--card);
  color: var(--ink);
}

button {
  font: inherit;
  padding: 10px 14px;
  margin: 4px 0;
  border: 0;
  border-radius: 8px;
  background: var(--green);
  color: #fff;
  cursor: pointer;
}

button.alt {
  background: var(--tag);
  color: #13261d;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 12px;
}

.stats div {
  background: var(--tag);
  color: #13261d;
  border-radius: 8px;
  padding: 10px;
}

.stats b {
  display: block;
  font-size: 1.2rem;
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  border-top: 1px dashed var(--line);
  padding: 8px 0;
  flex-wrap: wrap;
}

#toast {
  position: fixed;
  bottom: 16px;
  inset-inline: 16px;
  background: #13261d;
  color: #fff;
  padding: 12px;
  border-radius: 8px;
}

/* بطاقة قراءة الفاتورة الأفقية */

.receipt-box {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0,1fr) minmax(0,1fr);
  align-items: center;
  gap: 14px;
  padding: 20px;
  border-radius: 20px;
  background: linear-gradient(135deg,#102b1e,#173b2a);
  border: 1px solid #315b43;
  color: #edf8ef;
  box-shadow: 0 12px 28px rgba(0,0,0,.18);
}

.receipt-head {
  grid-column: 1/-1;
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  margin: 0 0 2px;
}

.receipt-head h3 {
  margin: 0 0 6px;
  font-size: 1.2rem;
  color: #fff;
}

.receipt-head p {
  margin: 0;
  color: #b9d0c1;
  line-height: 1.7;
  font-size: .92rem;
}

.receipt-icon {
  flex: 0 0 58px;
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: linear-gradient(145deg,#f4d45c,#dcae32);
  color: #173321;
  font-size: 2rem;
  box-shadow: 0 6px 18px rgba(231,190,64,.18);
}

.receipt-actions {
  grid-column: 1/-1;
  display: grid;
  grid-template-columns: repeat(2,minmax(0,1fr));
  gap: 10px;
  width: 100%;
}

.receipt-pick,
.scan-button {
  width: 100%;
  min-width: 0;
  min-height: 54px;
  margin: 0;
  padding: 12px 10px;
  border-radius: 14px;
  font-weight: 700;
  line-height: 1.45;
  white-space: normal;
}

.receipt-pick {
  background: #087b50;
  color: #fff;
  border: 1px solid #159765;
}

.receipt-pick.camera-pick {
  background: #0b6545;
}

.receipt-selected {
  min-width: 0;
  margin: 0;
  padding: 12px;
  border-radius: 12px;
  background: rgba(4,23,15,.55);
  border: 1px solid #315b43;
  color: #c9ddcf;
  text-align: center;
  overflow-wrap: anywhere;
}

.scan-button {
  background: linear-gradient(135deg,#0aa66b,#078354);
  color: #fff;
}

#ocrStatus,
#ocrReview {
  grid-column: 1/-1;
  min-width: 0;
  margin: 0;
}

#ocrReview {
  width: 100%;
}

.file-hidden {
  display: none !important;
}

@media(max-width:480px) {
  .receipt-box {
    gap: 10px;
    padding: 14px;
  }

  .receipt-head {
    gap: 10px;
  }

  .receipt-icon {
    flex-basis: 46px;
    width: 46px;
    height: 46px;
    font-size: 1.6rem;
  }

  .receipt-head h3 {
    font-size: 1rem;
  }

  .receipt-head p {
    font-size: .8rem;
  }

  .receipt-pick,
  .scan-button {
    font-size: .82rem;
    padding: 10px 6px;
    min-height: 50px;
  }

  .receipt-selected {
    font-size: .78rem;
    padding: 9px 5px;
  }
}
</style>
`);
