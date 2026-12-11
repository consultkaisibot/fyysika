// Lainevann – video õpetajale: kuidas simulatsiooni tunnis kasutada
// Maailmapunkt (cm) → ekraanipunkt lainevanni lõuendil
const W = (a, x, y) => a.js(([x, y]) => { const r = document.getElementById('cv').getBoundingClientRect(); return [r.left + __lv.X(x), r.top + __lv.Y(y)]; }, [x, y]);
const settle = (a, T) => a.js(T => { const L = __lv; const p = L.st.play; L.st.play = false; const t = L.simTime + T; while (L.simTime < t) L.stepN(10); L.st.play = p; }, T);
module.exports = {sim:'lainevann', clips:'lainevann_clips.json', scenes:[
  {name:'pealkiri', speech:'lt0', min:4, run:async a => {
    await a.card('Lainevann', 'Video õpetajale: kuidas simulatsiooni tunnis kasutada', 'kaisi.ee/fyysika/lainevann');
    await a.wait(4);
    await a.card(null);
  }},
  {name:'tasalaine', speech:'lt1', caption:'Vasakul lainetekitaja, tasalaine levib paremale. Aegluubis: 2× … 20×.', run:async a => {
    await a.moveTo(700, 600, 0.3, false);
    await a.wait(3.5);
    await a.slider('#slow', 3, 1.0);
    await a.wait(2.2);
    await a.slider('#slow', 6, 0.8);
    await a.wait(0.5);
    await a.click('#play');
    await a.wait(1.2);
    await a.click('#play');
  }},
  {name:'kitsas pilu', speech:'lt2', caption:'Valmis katsed: kitsas pilu, lai ava, väike ja suur tõke, kaks pilu. „Kiiresti edasi“ – kuni lained täidavad vanni.', run:async a => {
    await a.click('#presets button[data-p=kitsas]');
    await a.moveTo(800, 560, 0.6, false);
    await a.wait(3.5);
    await a.click('#fast');
    await a.wait(2.5);
  }},
  {name:'pilu laius', speech:'lt3', caption:'Valge käepide: pilu laius. Tõket saab lohistada külgsuunas.', run:async a => {
    const xb = await a.js(() => __lv.st.xb);
    const [x1, y1] = await W(a, xb, 0.5), [, y2] = await W(a, xb, 3);
    await a.dragScreen(x1, y1, x1, y2, 1.6);
    await a.wait(1.2);
    const [bx, by] = await W(a, xb, 9), [bx2] = await W(a, xb + 4, 0);
    await a.dragScreen(bx, by, bx2, by, 1.4);
    await a.wait(1.0);
  }},
  {name:'ringlaine', speech:'lt4', caption:'Allikas: tasalaine või ringlaine. Ringlaine allikat saab lohistada.', run:async a => {
    await a.click('#srcBtns button[data-s=point]');
    await settle(a, 1.2);
    await a.wait(1.2);
    const [sx, sy] = await a.js(() => [__lv.st.sx, __lv.st.sy]);
    const [x1, y1] = await W(a, sx, sy), [x2, y2] = await W(a, sx - 3, sy + 7);
    await a.dragScreen(x1, y1, x2, y2, 1.8);
    await a.wait(1.5);
  }},
  {name:'lainepikkus', speech:'lt5', caption:'Lainepikkus λ = 1 … 4 cm; sagedus f = v/λ (v = 25 cm/s).', run:async a => {
    await a.click('#presets button[data-p=tasalaine]');
    await settle(a, 2.2);
    await a.slider('#lam', 3, 1.4);
    await a.wait(0.6);
    await a.highlight('#freqV', true);
    await a.wait(2.0);
    await a.highlight('#freqV', false);
  }},
  {name:'intensiivsus', speech:'lt6', caption:'„Intensiivsus“: kus lained on tugevad. Kollane – maksimumid, punane – miinimumid.', tail:1.2, run:async a => {
    await a.click('#presets button[data-p=kakspilu]');
    await settle(a, 3.5);
    await a.wait(1.5);
    await a.click('#viewBtns button[data-v=int]');
    await a.moveTo(1050, 600, 0.6, false);
    await a.wait(3);
  }},
  {name:'sond', speech:'lt7', caption:'Hiir joonisel: amplituud ja käiguvahe selles punktis (telefonis puuduta joonist).', run:async a => {
    await a.scrollTo('#probe');
    const xb = await a.js(() => __lv.st.xb);
    const th = Math.asin(0.2), [px, py] = await W(a, xb + 18*Math.cos(th), 18*Math.sin(th));
    await a.moveTo(px, py, 1.0);
    await a.highlight('#probe', true);
    await a.wait(3);
    const th2 = Math.asin(0.4), [qx, qy] = await W(a, xb + 18*Math.cos(th2), 18*Math.sin(th2));
    await a.moveTo(qx, qy, 1.0);
    await a.wait(2.5);
    await a.highlight('#probe', false);
  }},
  {name:'tulemused', speech:'lt8', caption:'Paneelis: tulemused valemitega, kasutamise juhend ja mudeli kirjeldus.', run:async a => {
    await a.moveTo(1100, 680, 0.5, false);
    await a.scrollTo('#readout');
    await a.highlight('#readout', true);
    await a.wait(3);
    await a.highlight('#readout', false);
  }},
  {name:'lõpp', caption:'', min:3, run:async a => {
    await a.card('Kõik simulatsioonid', '', 'kaisi.ee/fyysika');
    await a.wait(3);
  }}
]};
