import { spawn } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find((d) => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html"); let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
for (const width of [1280, 390]) {
  const port = width === 1280 ? 9985 : 9986;
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets; for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl); await new Promise((r) => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url); };
    const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url }); await new Promise((r) => setTimeout(r, 700));
    const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`); await new Promise((r) => setTimeout(r, 500));
    check(`${width} title`, await ev(`document.title.includes("Oat BD")`));
    check(`${width} 7 tabs`, await ev(`document.querySelectorAll("#tabs button").length===7`));
    check(`${width} bangla visible`, await ev(`document.body.textContent.includes("ওট")`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll("#facts .card").length===8`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    await ev(`document.querySelector('[data-tab="uses"]').click()`);
    check(`${width} uses 7 cards`, await ev(`document.querySelectorAll("#uses .card").length===7`));
    await ev(`document.getElementById("useCat").value="fodder";document.getElementById("useCat").dispatchEvent(new Event("change"))`);
    check(`${width} uses fodder filter 2`, await ev(`document.querySelectorAll("#uses .card").length===2`));
    await ev(`document.getElementById("useSearch").value="bran";document.getElementById("useSearch").dispatchEvent(new Event("input"))`);
    check(`${width} uses search empty in fodder`, await ev(`document.querySelectorAll("#uses .card").length===0`));
    await ev(`document.querySelector('[data-tab="plan"]').click();document.getElementById("areaDec").value="100";document.getElementById("sowDate").value="2026-11-15";document.getElementById("planForm").requestSubmit()`);
    check(`${width} plan 100dec seed 12.1kg`, await ev(`document.getElementById("planOut").textContent.includes("12.1")`));
    check(`${width} plan cut date`, await ev(`document.getElementById("planOut").textContent.includes("2027-01-21")`));
    await ev(`document.getElementById("areaDec").value="-1";document.getElementById("planForm").requestSubmit()`);
    check(`${width} plan invalid`, await ev(`document.getElementById("planErr").textContent.length>0`));
    await ev(`document.querySelector('[data-tab="kitchen"]').click();document.getElementById("dryGrams").value="40";document.getElementById("kitchenForm").requestSubmit()`);
    check(`${width} kitchen 40g 152kcal`, await ev(`document.getElementById("kitchenOut").textContent.includes("152")`));
    check(`${width} kitchen beta 53%`, await ev(`document.getElementById("kitchenOut").textContent.includes("53%")`));
    await ev(`document.querySelector('[data-tab="log"]').click()`);
    check(`${width} log empty`, await ev(`document.body.textContent.includes("No entries yet")`));
    await ev(`document.getElementById("logDate").value="2026-12-20";document.getElementById("logKg").value="250";document.getElementById("logForm").requestSubmit()`);
    check(`${width} log persisted`, await ev(`JSON.parse(localStorage.getItem("oat-bd-log")).length===1`));
    await ev(`document.getElementById("logDate").value="2099-01-01";document.getElementById("logKg").value="1";document.getElementById("logForm").requestSubmit()`);
    check(`${width} log future rejected`, await ev(`JSON.parse(localStorage.getItem("oat-bd-log")).length===1&&document.getElementById("logErr").textContent.includes("future")`));
    await ev(`document.querySelector('[data-tab="quiz"]').click();document.querySelector(".quizopt").click()`);
    check(`${width} quiz answer marked`, await ev(`document.querySelector(".quizopt.right")!==null`));
    await ev(`document.getElementById("langBtn").click()`);
    check(`${width} bangla toggle`, await ev(`document.documentElement.lang==="bn"&&document.body.textContent.includes("কুইজ")`));
    check(`${width} no page errors `+JSON.stringify(errors), errors.length === 0);
    check(`${width} zero network`, net.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(`\n${pass}/${pass + fail} passed`); process.exit(fail ? 1 : 0);
