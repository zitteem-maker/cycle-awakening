// Visuels réseaux sociaux (Instagram 1080×1350). Usage : node scripts/build-social.mjs
// Sortie : social/launch-soon-{fr,en}.png (post 4:5) et social/story-launch-soon-{fr,en}.png (story 9:16)
import { chromium } from 'playwright-core';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const root = new URL('../', import.meta.url).pathname;
const b64 = (p, mime) => `data:${mime};base64,${readFileSync(root + p).toString('base64')}`;
const f = (p) => b64(`node_modules/@fontsource/${p}`, 'font/woff2');
const logo = b64('public/brand/logo-clair.svg', 'image/svg+xml');
const couv = b64('book/src/images/couverture/couverture.jpg', 'image/jpeg');

const textes = {
  fr: { eyebrow: 'Bientôt', taille: 132, titre: 'Redevenir toi.<br><em>Chaque mois.</em>', sous: 'Le guide du cycle arrive. Livre digital, simple, concret, sans culpabilité.', cta: 'Sois prévenue en premier', lien: 'cycleawakening.com' },
  en: { eyebrow: 'Coming soon', taille: 104, titre: 'Come back to yourself.<br><em>Every month.</em>', sous: 'The cycle guide is almost here. A digital book: simple, practical, guilt-free.', cta: 'Be the first to know', lien: 'cycleawakening.com/en' },
};
const page = (t) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Cormorant;font-weight:500;src:url(${f('cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2')})}
@font-face{font-family:Cormorant;font-weight:500;font-style:italic;src:url(${f('cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2')})}
@font-face{font-family:Inter;font-weight:500;src:url(${f('inter/files/inter-latin-500-normal.woff2')})}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;position:relative;overflow:hidden;color:#F7F4EF;font-family:Inter,sans-serif;background:linear-gradient(165deg,#1A3028 0%,#122219 100%)}
.halo{position:absolute;border-radius:50%;filter:blur(90px)}
.h1{width:700px;height:700px;left:-220px;top:-160px;background:#2D4A3E;opacity:.7}
.h2{width:520px;height:520px;right:-180px;bottom:120px;background:#E0257A;opacity:.16}
.h3{width:480px;height:480px;left:80px;bottom:-200px;background:#9FC0B0;opacity:.16}
.in{position:relative;height:100%;padding:96px 96px 88px;display:flex;flex-direction:column}
.logo{width:300px}
.eyebrow{margin-top:100px;font-size:26px;letter-spacing:.32em;text-transform:uppercase;color:#9FC0B0}
h1{font-family:Cormorant;font-weight:500;font-size:132px;line-height:1.02;margin-top:28px;text-shadow:0 2px 0 rgba(255,255,255,.12),0 18px 40px rgba(0,0,0,.25)}
h1 em{color:#E0257A;font-style:italic}
.sous{font-size:34px;line-height:1.45;max-width:560px;margin-top:44px;color:#F7F4EF;opacity:.92}
.livre{position:absolute;right:96px;bottom:215px;width:290px;height:380px;object-fit:cover;border-radius:170px 170px 8px 8px;box-shadow:0 40px 70px -24px rgba(0,0,0,.6)}
.bas{margin-top:auto;display:flex;align-items:center;justify-content:space-between}
.cta{background:#F7F4EF;color:#1A3028;font-size:26px;letter-spacing:.12em;text-transform:uppercase;padding:26px 44px;border-radius:999px}
.lien{font-size:26px;letter-spacing:.06em;color:#9FC0B0}
</style>
<div class="halo h1"></div><div class="halo h2"></div><div class="halo h3"></div>
<div class="in">
<img class="logo" src="${logo}">
<p class="eyebrow">${t.eyebrow}</p>
<h1 style="font-size:${t.taille}px">${t.titre}</h1>
<p class="sous">${t.sous}</p>
<img class="livre" src="${couv}">
<div class="bas"><span class="cta">${t.cta}</span><span class="lien">${t.lien}</span></div>
</div>`;


// Story 1080×1920 : zones de sécurité d'Instagram (≈250 px en haut, ≈340 px en bas) laissées libres.
const histoire = (t) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Cormorant;font-weight:500;src:url(${f('cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2')})}
@font-face{font-family:Cormorant;font-weight:500;font-style:italic;src:url(${f('cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2')})}
@font-face{font-family:Inter;font-weight:500;src:url(${f('inter/files/inter-latin-500-normal.woff2')})}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;position:relative;overflow:hidden;color:#F7F4EF;font-family:Inter,sans-serif;background:linear-gradient(165deg,#1A3028 0%,#122219 100%)}
.halo{position:absolute;border-radius:50%;filter:blur(100px)}
.h1{width:800px;height:800px;left:-300px;top:-100px;background:#2D4A3E;opacity:.7}
.h2{width:600px;height:600px;right:-220px;top:900px;background:#E0257A;opacity:.16}
.h3{width:560px;height:560px;left:60px;bottom:-160px;background:#9FC0B0;opacity:.14}
.in{position:relative;height:100%;padding:270px 96px 360px;display:flex;flex-direction:column;align-items:center;text-align:center}
.logo{width:320px}
.arche{width:420px;height:520px;object-fit:cover;border-radius:210px 210px 10px 10px;margin-top:70px;box-shadow:0 40px 70px -24px rgba(0,0,0,.6)}
.eyebrow{margin-top:70px;font-size:28px;letter-spacing:.34em;text-transform:uppercase;color:#9FC0B0}
h1{font-family:Cormorant;font-weight:500;font-size:${t.taille}px;line-height:1.04;margin-top:26px;text-shadow:0 2px 0 rgba(255,255,255,.12),0 18px 40px rgba(0,0,0,.25)}
h1 em{color:#E0257A;font-style:italic}
.sous{font-size:34px;line-height:1.45;max-width:700px;margin-top:36px;opacity:.92}
</style>
<div class="halo h1"></div><div class="halo h2"></div><div class="halo h3"></div>
<div class="in">
<img class="logo" src="${logo}">
<img class="arche" src="${couv}">
<p class="eyebrow">${t.eyebrow}</p>
<h1>${t.titre}</h1>
<p class="sous">${t.sous}</p>
</div>`;

mkdirSync(root + 'social', { recursive: true });
const nav = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [l, t] of Object.entries(textes)) {
  const p = await nav.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const tmp = `${root}node_modules/.cache/social-${l}.html`;
  mkdirSync(`${root}node_modules/.cache`, { recursive: true });
  writeFileSync(tmp, page(t));
  await p.goto(pathToFileURL(tmp).href);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${root}social/launch-soon-${l}.png` });
}
for (const [l, t] of Object.entries(textes)) {
  const p = await nav.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const tmp = `${root}node_modules/.cache/story-${l}.html`;
  writeFileSync(tmp, histoire({ ...t, taille: l === 'en' ? 100 : 118 }));
  await p.goto(pathToFileURL(tmp).href);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${root}social/story-launch-soon-${l}.png` });
}
await nav.close();
