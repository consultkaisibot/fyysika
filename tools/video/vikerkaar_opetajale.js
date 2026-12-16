// Lisastseenid murdumise õpetaja videole: olukord „Vihmapiisk“ (pannakse vana video lõpukaardi ette)
const P = (a, x, y) => a.js(([x, y]) => { const r = document.getElementById('cv').getBoundingClientRect(); return [r.left + __rf.X(x), r.top + __rf.Y(y)]; }, [x, y]);
const SRC = a => a.js(() => { const s = __rf.sourceRay(), r = document.getElementById('cv').getBoundingClientRect(); return [r.left + __rf.X(s.S[0]), r.top + __rf.Y(s.S[1])]; });
async function dragAlpha(a, al, sec = 1.6){
  const [x, y] = await SRC(a); const [, y2] = await P(a, 0, 6*Math.sin(al*Math.PI/180));
  await a.dragScreen(x, y, x, y2, sec);
}
// tiiter lõuendi kohale üles (all kataks vaatlejat ja väljuvat kiirt)
const CAP_TOP = a => a.js(() => { Object.assign(document.getElementById('__cap').style, {bottom:'auto', top:'62px', left:'810px', maxWidth:'860px'}); });
module.exports = {sim:'murdumine', clips:'vikerkaar_clips.json', scenes:[
  {name:'pealkiri', speech:'vt0', min:3.5, run:async a => {
    await a.card('Uus olukord: vihmapiisk', 'Vikerkaare tekkimine', 'kaisi.ee/fyysika/murdumine');
    await a.js(() => { __rf.st.alpha = 40; __rf.st.drop.alpha = 30; document.querySelector('aside').scrollTop = 0; });   // algus: tavaline kiir, mitte veel vikerkaare kiir
    await a.wait(3.3);
    await CAP_TOP(a);
    await a.card(null);
  }},
  {name:'vali ja lohista', speech:'vt1', caption:'Olukord „Vihmapiisk“: valge valgus on kohe sees. Lohista valgusallikat üles-alla.', run:async a => {
    await a.click('#scenes button[data-s=drop]');
    await a.wait(1.2);
    await dragAlpha(a, 50, 1.6);
    await a.wait(0.4);
    await dragAlpha(a, 75, 1.6);
  }},
  {name:'vikerkaare kiir', speech:'vt2', caption:'„Vali vikerkaare kiir“ → kõige heledam suund. 2 sisepeegeldust = teine vikerkaar.', run:async a => {
    await a.click('#btnDescartes');
    await a.wait(2.2);
    await a.click('#dropKs button[data-k="2"]');
    await a.wait(1.2);
    await a.scrollTo('#readout');
    await a.highlight('#readout', true);
    await a.wait(2.4);
    await a.highlight('#readout', false);
  }},
  {name:'palju kiiri', speech:'vt3', caption:'„Palju kiiri“: graafik näitab, mitu kiirt väljub igas suunas.', run:async a => {
    await a.click('#dropKs button[data-k="1"]');
    await a.click('#dropViews button[data-dv=many]');
    await a.wait(1.0);
    await a.moveTo(1150, 640, 1.0, false);
  }},
  {name:'vaatleja', speech:'vt4', caption:'„Vaatleja“: lohista päikest. Teise vikerkaare saab linnukesega välja lülitada.', tail:1.2, run:async a => {
    await a.js(() => { __rf.st.drop.sunH = 10; __rf.st.drop.second = true; });
    await a.click('#dropViews button[data-dv=sky]');
    await a.wait(0.6);
    // päike → 35° kõrgusele, lohistades päikest
    const [sx, sy, tx, ty] = await a.js(() => {
      const L = __rf.skyLayout(), r = document.getElementById('cv').getBoundingClientRect(), h = __rf.st.drop.sunH*Math.PI/180;
      const rs = Math.min((L.ex - 20)/Math.cos(h), (L.ey - 20)/Math.max(1e-6, Math.sin(h)));
      const t = 35*Math.PI/180, rt = Math.min(rs, (L.ey - 30)/Math.sin(t));
      return [r.left + L.ex - Math.cos(h)*rs, r.top + L.ey - Math.sin(h)*rs, r.left + L.ex - Math.cos(t)*rt, r.top + L.ey - Math.sin(t)*rt];
    });
    await a.dragScreen(sx, sy, tx, ty, 2.4);
    await a.wait(0.4);
    await a.click('#optSecond');
    await a.wait(0.8);
  }},
]};
