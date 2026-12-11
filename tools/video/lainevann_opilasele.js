// Lainevann – video õpilasele: difraktsioon ja interferents
const W = (a, x, y) => a.js(([x, y]) => { const r = document.getElementById('cv').getBoundingClientRect(); return [r.left + __lv.X(x), r.top + __lv.Y(y)]; }, [x, y]);
// arvuta pilt valmis (lained jõuavad vanni lõppu), et iga katse algaks välja kujunenud pildiga
const settle = (a, T) => a.js(T => { const L = __lv; const p = L.st.play; L.st.play = false; const t = L.simTime + T; while (L.simTime < t) L.stepN(10); L.st.play = p; }, T);
const preset = async (a, p, T = 3) => { await a.click(`#presets button[data-p=${p}]`); await settle(a, T); };
module.exports = {sim:'lainevann', clips:'lainevann_clips.json', scenes:[
  {name:'pealkiri', speech:'ls0', min:4.5, run:async a => {
    await a.card('Lainevann', 'Difraktsioon ja interferents', 'kaisi.ee/fyysika/lainevann');
    await a.js(() => { const L = __lv; L.preset('tasalaine'); L.st.play = false; while (L.simTime < 2.2) L.stepN(10); L.st.play = true; });
    await a.wait(4.5);
    await a.card(null);
  }},
  {name:'tasalaine', speech:'ls1', caption:'λ – kahe naaberharja vahe.  f = v/λ = 25 cm/s : 2 cm = 12,5 Hz', run:async a => {
    // kursor näitab kahe naaberharja vahet (mõõtlõik λ ülal vasakul)
    await a.moveTo(378, 24, 0.8, false);
    await a.wait(2.5);
    await a.moveTo(900, 620, 0.8, false);
  }},
  {name:'ringlaine', speech:'ls2', caption:'Ringlaine: amplituud kahaneb kaugusega (∝ 1/√r).', run:async a => {
    await preset(a, 'ringlaine', 1.6);
    await a.moveTo(1150, 650, 0.6, false);
  }},
  {name:'kitsas pilu', speech:'ls3', caption:'Pilu kitsam kui λ: pilu taga ringlaine – tugev difraktsioon.', run:async a => {
    await preset(a, 'kitsas');
    await a.moveTo(1150, 650, 0.6, false);
  }},
  {name:'lai ava', speech:'ls4', caption:'Ava palju laiem kui λ: peaaegu sirge kimp, paindumine ainult servades.', run:async a => {
    await preset(a, 'lai');
    await a.moveTo(1150, 650, 0.6, false);
  }},
  {name:'väike tõke', speech:'ls5', caption:'Tõke väiksem kui λ: lained lähevad ümber, varju peaaegu pole.', run:async a => {
    await preset(a, 'vaiketoke');
    await a.moveTo(1150, 650, 0.6, false);
  }},
  {name:'suur tõke', speech:'ls6', caption:'Suur tõke: taha jääb vari. Difraktsioon on tugev, kui ava või tõke ≲ λ.', tail:1.2, run:async a => {
    await preset(a, 'suurtoke');
    await a.moveTo(1150, 650, 0.6, false);
    await a.wait(3);
    await a.click('#viewBtns button[data-v=int]');
    await a.moveTo(1150, 650, 0.6, false);
  }},
  {name:'kaks pilu', speech:'ls7', caption:'Hari + hari → tugevneb, hari + lohk → kustub: interferents.', run:async a => {
    await a.click('#viewBtns button[data-v=wave]');
    await preset(a, 'kakspilu', 3.5);
    await a.moveTo(1150, 650, 0.6, false);
  }},
  {name:'maksimumid', speech:'ls8', caption:'d·sin θ = mλ:  sin θ₁ = 2 cm / 5 cm  →  θ₁ = 23,6°.  Miinimumid: d·sin θ = (m + ½)λ', tail:1.2, run:async a => {
    await a.click('#viewBtns button[data-v=int]');
    const xb = await a.js(() => __lv.st.xb);
    const th = Math.asin(0.4), [px, py] = await W(a, xb + 20*Math.cos(th), 20*Math.sin(th));
    await a.moveTo(px, py, 1.2, false);
    await a.wait(2);
  }},
  {name:'λ = 3 cm', speech:'ls9', caption:'λ = 3 cm:  sin θ₁ = 3/5  →  θ₁ = 36,9° – maksimumid lähevad laiali.', tail:1.5, run:async a => {
    await a.slider('#lam', 3, 1.2);
    await settle(a, 2.5);
    const xb = await a.js(() => __lv.st.xb);
    const th = Math.asin(0.6), [px, py] = await W(a, xb + 18*Math.cos(th), 18*Math.sin(th));
    await a.moveTo(px, py, 1.2, false);
    await a.wait(2.5);
  }},
  {name:'lõpp', caption:'', min:3, run:async a => {
    await a.card('Kõik simulatsioonid', '', 'kaisi.ee/fyysika');
    await a.wait(3);
  }}
]};
