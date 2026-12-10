const fs = require("fs");
const path = require("path");

const PUBLIC = path.join(__dirname, "..", "frontend", "public");
const SITE = "https://hamroastro.com";

const ORD = ["1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th","11th","12th"];

const signs = [
  { slug: "mesh", name: "Mesh", deva: "मेष", english: "Aries", symbol: "The ram", planet: "Mangal (Mars)", element: "Fire", quality: "Movable (Chara)",
    intro: "energetic, direct and quick to act",
    traits: "Mesh is linked with courage, initiative and a competitive spirit. People of this Rashi are often described as natural starters who prefer action over waiting. Traditionally, the same drive can show up as impatience or a quick temper." },
  { slug: "brish", name: "Brish", deva: "वृष", english: "Taurus", symbol: "The bull", planet: "Shukra (Venus)", element: "Earth", quality: "Fixed (Sthira)",
    intro: "patient, steady and fond of comfort",
    traits: "Brish is linked with patience, loyalty and a love of stability. People of this Rashi are often described as dependable and determined, with an appreciation for good food, music and beauty. Traditionally, the same steadiness can show up as stubbornness or resistance to change." },
  { slug: "mithun", name: "Mithun", deva: "मिथुन", english: "Gemini", symbol: "The couple (twins)", planet: "Budh (Mercury)", element: "Air", quality: "Dual (Dwiswabhava)",
    intro: "curious, talkative and quick-minded",
    traits: "Mithun is linked with curiosity, communication and adaptability. People of this Rashi are often described as quick learners who enjoy conversation and variety. Traditionally, the same restlessness can show up as difficulty settling on one thing." },
  { slug: "karkat", name: "Karkat", deva: "कर्कट", english: "Cancer", symbol: "The crab", planet: "Chandra (Moon)", element: "Water", quality: "Movable (Chara)",
    intro: "caring, sensitive and protective of family",
    traits: "Karkat is linked with emotion, intuition and nurturing. People of this Rashi are often described as deeply attached to home and family. Traditionally, the same sensitivity can show up as mood changes or holding on to the past." },
  { slug: "singha", name: "Singha", deva: "सिंह", english: "Leo", symbol: "The lion", planet: "Surya (Sun)", element: "Fire", quality: "Fixed (Sthira)",
    intro: "confident, generous and natural leaders",
    traits: "Singha is linked with confidence, warmth and leadership. People of this Rashi are often described as generous and happy to take charge. Traditionally, the same strength can show up as pride or a strong need for recognition." },
  { slug: "kanya", name: "Kanya", deva: "कन्या", english: "Virgo", symbol: "The maiden", planet: "Budh (Mercury)", element: "Earth", quality: "Dual (Dwiswabhava)",
    intro: "careful, practical and detail-oriented",
    traits: "Kanya is linked with analysis, service and practicality. People of this Rashi are often described as organised and helpful, with an eye for detail. Traditionally, the same care can show up as over-thinking or being too critical." },
  { slug: "tula", name: "Tula", deva: "तुला", english: "Libra", symbol: "The scales", planet: "Shukra (Venus)", element: "Air", quality: "Movable (Chara)",
    intro: "balanced, diplomatic and fond of harmony",
    traits: "Tula is linked with fairness, partnership and harmony. People of this Rashi are often described as pleasant and socially skilled. Traditionally, the same wish for balance can show up as indecision or avoiding conflict." },
  { slug: "brischik", name: "Brischik", deva: "वृश्चिक", english: "Scorpio", symbol: "The scorpion", planet: "Mangal (Mars)", element: "Water", quality: "Fixed (Sthira)",
    intro: "intense, determined and private",
    traits: "Brischik is linked with depth, determination and strong emotions. People of this Rashi are often described as focused and loyal. Traditionally, the same intensity can show up as secrecy or holding grudges." },
  { slug: "dhanu", name: "Dhanu", deva: "धनु", english: "Sagittarius", symbol: "The archer", planet: "Guru (Jupiter)", element: "Fire", quality: "Dual (Dwiswabhava)",
    intro: "optimistic, honest and fond of freedom",
    traits: "Dhanu is linked with optimism, learning and a love of travel and ideas. People of this Rashi are often described as straightforward and open-minded. Traditionally, the same frankness can show up as bluntness or restlessness." },
  { slug: "makar", name: "Makar", deva: "मकर", english: "Capricorn", symbol: "The sea-goat", planet: "Shani (Saturn)", element: "Earth", quality: "Movable (Chara)",
    intro: "disciplined, ambitious and responsible",
    traits: "Makar is linked with discipline, patience and ambition. People of this Rashi are often described as hardworking and practical. Traditionally, the same seriousness can show up as reserve or too much focus on work." },
  { slug: "kumbha", name: "Kumbha", deva: "कुम्भ", english: "Aquarius", symbol: "The water-bearer", planet: "Shani (Saturn)", element: "Air", quality: "Fixed (Sthira)",
    intro: "independent, inventive and community-minded",
    traits: "Kumbha is linked with originality, independence and humanitarian ideas. People of this Rashi are often described as friendly yet individual. Traditionally, the same independence can show up as aloofness or fixed opinions." },
  { slug: "meen", name: "Meen", deva: "मीन", english: "Pisces", symbol: "The fish", planet: "Guru (Jupiter)", element: "Water", quality: "Dual (Dwiswabhava)",
    intro: "gentle, imaginative and compassionate",
    traits: "Meen is linked with compassion, imagination and intuition. People of this Rashi are often described as sensitive and artistic. Traditionally, the same dreaminess can show up as escapism or difficulty with practical limits." }
];

const css = `
    body { margin: 0; background: #0C141D; color: #e8e6e0; font-family: system-ui, sans-serif; line-height: 1.7; }
    main { max-width: 720px; margin: 0 auto; padding: 32px 20px 64px; }
    h1, h2 { color: #E3B84A; line-height: 1.25; }
    a { color: #E3B84A; }
    .cta { display: inline-block; margin-top: 16px; padding: 12px 22px; background: #E3B84A; color: #0C141D; text-decoration: none; border-radius: 8px; font-weight: 600; }
    table { border-collapse: collapse; width: 100%; margin: 16px 0; }
    td { border-bottom: 1px solid #25303d; padding: 8px 4px; }
    td:first-child { color: #9aa3ad; width: 40%; }
    .others { line-height: 2; }
`;

function head(title, desc, url) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Hamro Astro" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/og-image.jpg" />
  <link rel="icon" type="image/png" href="/hamroastrology_logo.png" />
  <style>${css}  </style>
</head>
`;
}

function links() {
  return signs.map(x => `<a href="/rashi/${x.slug}/">${x.name}</a>`).join(" · ");
}

function signPage(s, i) {
  const url = `${SITE}/rashi/${s.slug}/`;
  const title = `${s.name} Rashi (${s.english}) – Traits &amp; Ruling Planet | Hamro Astro`;
  const desc = `Learn about ${s.name} Rashi (${s.deva}, ${s.english}) in Vedic astrology: ruling planet, element, personality traits and how to ask an astrologer about your chart.`;
  return head(title, desc, url) + `<body>
  <main>
    <p><a href="/">← Hamro Astro</a> · <a href="/rashi/">All Rashi</a></p>
    <h1>${s.name} Rashi (${s.deva}) – ${s.english}</h1>
    <p>${s.name} is the ${ORD[i]} sign of the zodiac in Vedic (Jyotish) astrology. People with the Moon in ${s.name} are traditionally described as ${s.intro}.</p>

    <h2>${s.name} Rashi at a glance</h2>
    <table>
      <tr><td>Sign number</td><td>${ORD[i]} Rashi</td></tr>
      <tr><td>English name</td><td>${s.english}</td></tr>
      <tr><td>Symbol</td><td>${s.symbol}</td></tr>
      <tr><td>Ruling planet</td><td>${s.planet}</td></tr>
      <tr><td>Element</td><td>${s.element}</td></tr>
      <tr><td>Quality</td><td>${s.quality}</td></tr>
    </table>

    <h2>Personality traits</h2>
    <p>${s.traits}</p>

    <h2>Know your Rashi</h2>
    <p>Your Rashi in Jyotish is decided by the position of the Moon at your birth, not the Sun. To find yours, you need your date, time and place of birth.</p>

    <h2>Ask an astrologer</h2>
    <p>A general description only goes so far. A full reading looks at your whole birth chart. You can chat with an experienced astrologer on Hamro Astro and ask about your Rashi, career, relationships or timing.</p>
    <a class="cta" href="/">Chat with an astrologer</a>

    <h2>Other Rashi</h2>
    <p class="others">${links()}</p>
  </main>
</body>
</html>
`;
}

function indexPage() {
  const url = `${SITE}/rashi/`;
  const title = "The 12 Rashi in Vedic Astrology | Hamro Astro";
  const desc = "An overview of the 12 Rashi (zodiac signs) in Vedic astrology: Mesh, Brish, Mithun and more, with ruling planets, elements and traits.";
  const rows = signs.map((s, i) => `      <tr><td>${ORD[i]}</td><td><a href="/rashi/${s.slug}/">${s.name} (${s.deva})</a> – ${s.english}</td></tr>`).join("\n");
  return head(title, desc, url) + `<body>
  <main>
    <p><a href="/">← Hamro Astro</a></p>
    <h1>The 12 Rashi in Vedic Astrology</h1>
    <p>In Jyotish, your Rashi is the sign the Moon was in at your birth. Choose a Rashi below to read about its ruling planet, element and traits.</p>
    <table>
${rows}
    </table>
    <a class="cta" href="/">Chat with an astrologer</a>
  </main>
</body>
</html>
`;
}

function write(rel, content) {
  const file = path.join(PUBLIC, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, "utf8");
  console.log("wrote", rel);
}

signs.forEach((s, i) => write(`rashi/${s.slug}/index.html`, signPage(s, i)));
write("rashi/index.html", indexPage());

const urls = ["/", "/rashi/", ...signs.map(s => `/rashi/${s.slug}/`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${SITE}${u}</loc>
  </url>`).join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);