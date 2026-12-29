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
</style>
`);
