// Lisastseenid murdumise õpilase videole: vikerkaar vihmapiisas (pannakse vana video lõpukaardi ette)
// Lõuendi punkt (cm) → ekraan
const P = (a, x, y) => a.js(([x, y]) => { const r = document.getElementById('cv').getBoundingClientRect(); return [r.left + __rf.X(x), r.top + __rf.Y(y)]; }, [x, y]);
// valgusallika asukoht ekraanil ja punkt, kuhu lohistada, et langemisnurk oleks α (sin α = y/R)
const SRC = a => a.js(() => { const s = __rf.sourceRay(), r = document.getElementById('cv').getBoundingClientRect(); return [r.left + __rf.X(s.S[0]), r.top + __rf.Y(s.S[1])]; });
const YA = (a, al) => P(a, 0, 6*Math.sin(al*Math.PI/180)).then(q => q[1]);
async function dragAlpha(a, al, sec = 1.6){
  const [x, y] = await SRC(a); const y2 = await YA(a, al);
  await a.dragScreen(x, y, x, y2, sec);
}
// tiiter lõuendi kohale üles (all kataks vaatlejat ja väljuvat kiirt)
const CAP_TOP = a => a.js(() => { Object.assign(document.getElementById('__cap').style, {bottom:'auto', top:'62px', left:'810px', maxWidth:'860px'}); });
module.exports = {sim:'murdumine', clips:'vikerkaar_clips.json', scenes:[
  {name:'pealkiri', speech:'vs0', min:4, run:async a => {
    await a.card('Vikerkaar vihmapiisas', 'Uus olukord: vihmapiisk', 'kaisi.ee/fyysika/murdumine');
    await a.js(() => { document.querySelector('#scenes button[data-s=drop]').click(); document.querySelector('aside').scrollTop = 0; });
    await a.wait(3.6);
    await CAP_TOP(a);
    await a.card(null);
  }},
  {name:'teekond', speech:'vs1', caption:'Murdumine piisa sisenedes → peegeldus tagaküljelt → murdumine väljudes. Piisa sees on kõik nurgad võrdsed (β).', run:async a => {
    const [x1, y1] = await P(a, -5.2, 3.1), [x2, y2] = await P(a, 5.7, 1.9), [x3, y3] = await P(a, 2.4, -5.5);
    await a.moveTo(x1, y1, 0.8, false); await a.wait(1.6);
    await a.moveTo(x2, y2, 0.8, false); await a.wait(1.6);
    await a.moveTo(x3, y3, 0.8, false); await a.wait(1.0);
  }},
  {name:'nurk muutub', speech:'vs2', caption:'θ – väljuva kiire nurk päikesevastase suunaga. Esimesel vikerkaarel on see kõige rohkem ≈ 42°.', run:async a => {
    await dragAlpha(a, 30, 1.8); await a.wait(0.8);
    await dragAlpha(a, 80, 2.0); await a.wait(0.8);
    await dragAlpha(a, 59.4, 1.4); await a.wait(0.5);
  }},
  {name:'palju kiiri', speech:'vs3', caption:'Paljud kiired väljuvad peaaegu sama nurga all – seal on valgust kõige rohkem (graafiku tipp).', run:async a => {
    await a.click('#dropViews button[data-dv=many]');
    await a.wait(1.5);
    await a.moveTo(1150, 640, 1.0, false);
    await a.wait(1.0);
  }},
  {name:'värvid', speech:'vs4', caption:'Punane θ = 42,5°, violetne θ = 40,6° – punane on vikerkaare välisservas.', run:async a => {
    const [x, y] = await P(a, -9.5, -4.2);
    await a.moveTo(x, y, 1.0, false);
  }},
  {name:'vaatleja', speech:'vs5', caption:'Silma jõuab igast piisast üks värv: punane kõrgematelt, violetne madalamatelt piiskadelt.', run:async a => {
    await a.js(() => { __rf.st.drop.second = false; __rf.st.drop.sunH = 15; __rf.syncUI(); __rf.draw(); });
    await a.click('#dropViews button[data-dv=sky]');
    await a.wait(0.8);
    const [x, y] = await a.js(() => { const L = __rf.skyLayout(), r = document.getElementById('cv').getBoundingClientRect(); return [r.left + L.xc, r.top + L.ey - L.Dc*Math.tan((42.46 - 15)*Math.PI/180)]; });
    await a.moveTo(x - 8, y, 1.0, false);
  }},
  {name:'teine vikerkaar', speech:'vs6', caption:'Teine vikerkaar (2 sisepeegeldust) ≈ 50–54°, värvid vastupidi. Vahel tume riba.', run:async a => {
    await a.click('#optSecond');
    await a.wait(0.6);
    const [x, y] = await a.js(() => { const L = __rf.skyLayout(), r = document.getElementById('cv').getBoundingClientRect(); return [r.left + L.xc - 50, r.top + L.ey - L.Dc*Math.tan((46.3 - 15)*Math.PI/180)]; });
    await a.moveTo(x, y, 1.0, false);
  }},
  {name:'päike kõrgel', speech:'vs7', caption:'Päike kõrgemal kui 42° → esimene vikerkaar jääb silmapiiri alla.', tail:1.2, run:async a => {
    await a.slider('#sunH', 45, 3.0);
  }},
]};
