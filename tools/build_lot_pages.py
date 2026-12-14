"""Build one static, crawlable page per lot (lot/<N>/index.html, es/lot/<N>/index.html,
fr/lot/<N>/index.html), a lots index per locale, sitemap.xml and robots.txt from
js/fortunes(.es|.fr).js, js/plain(.es|.fr).js and js/whisper(.es|.fr).js.
Run from the repo root:  python3 tools/build_lot_pages.py  (needs node)."""
import json, os, subprocess, html, datetime
SITE = "https://guanyinlove.vercel.app"
GA = """  <script async src="https://www.googletagmanager.com/gtag/js?id=G-TW8PVXK9E2"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-TW8PVXK9E2');</script>"""
WORDS = "one two three four five six seven eight nine ten".split()

LOCALES = {
    "en": {
        "prefix": "",
        "html_lang": "en",
        "og_locale": "en_US",
        "nav_all": "All 100 lots",
        "lot_word": "Lot",
        "tone": {"good": "Leans favorable", "mixed": "Good with patience", "careful": "Proceed with care"},
        "kicker": lambda n: f"Guanyin oracle · Lot {n} of 100",
        "h1": lambda n: f"Guanyin Lot {n} Meaning",
        "title": lambda n: f"Guanyin Lot {n} Meaning – Plain-English Reading | Guanyin Love",
        "desc": lambda n, bl: f"Guanyin oracle lot {n} in plain English: {bl}"[:158],
        "in_one_line": "In one line",
        "whisper_h2": "Guanyin’s whisper",
        "zh_h2": "The original poem",
        "poem_h2": "The poem in English",
        "cta_strong": "Did this lot find you for a reason?",
        "cta_text": "Ask Guanyin your own question about love, career or money.",
        "cta_btn": "Ask your own question — your first full reading is free",
        "all_lots": "All lots",
        "footer": "For cultural appreciation and personal reflection only. Not medical, legal, financial or other professional advice. © Guanyin Love",
        "index_kicker": "Guanyin oracle",
        "index_h1": "All 100 Guanyin Lots and Their Meanings",
        "index_intro": "The traditional Guanyin oracle has one hundred numbered lots, each with a four-line poem. If you drew a lot at a temple, find its number below for a plain-English reading.",
        "index_cta_text": "Have a question on your heart?",
        "index_cta_btn": "Draw your own lot — the first full reading is free",
        "index_title": "All 100 Guanyin Lots and Their Meanings | Guanyin Love",
        "index_desc": "Every Guanyin oracle lot from 1 to 100 with a plain-English meaning. Find the temple fortune stick (kau cim) you drew and read its fortune for free.",
    },
    "es": {
        "prefix": "es/",
        "html_lang": "es",
        "og_locale": "es_ES",
        "nav_all": "Los 100 oráculos",
        "lot_word": "Lote",
        "tone": {"good": "Se inclina a favor", "mixed": "Bueno con paciencia", "careful": "Procede con cuidado"},
        "kicker": lambda n: f"Oráculo de Guanyin · Oráculo {n} de 100",
        "h1": lambda n: f"Significado del Oráculo {n} de Guanyin",
        "title": lambda n: f"Significado del Oráculo {n} de Guanyin – Lectura en Español Sencillo | Guanyin Love",
        "desc": lambda n, bl: f"Oráculo {n} de Guanyin en español sencillo: {bl}"[:158],
        "in_one_line": "En una línea",
        "whisper_h2": "El susurro de Guanyin",
        "zh_h2": "El poema original",
        "poem_h2": "El poema en español",
        "cta_strong": "¿Te encontró este oráculo por una razón?",
        "cta_text": "Hazle a Guanyin tu propia pregunta sobre el amor, el trabajo o el dinero.",
        "cta_btn": "Haz tu propia pregunta — tu primera lectura completa es gratis",
        "all_lots": "Todos los oráculos",
        "footer": "Solo para apreciación cultural y reflexión personal. No sustituye el consejo médico, legal, financiero ni de ningún otro profesional. © Guanyin Love",
        "index_kicker": "Oráculo de Guanyin",
        "index_h1": "Los 100 Oráculos de Guanyin y Sus Significados",
        "index_intro": "El oráculo tradicional de Guanyin tiene cien oráculos numerados, cada uno con un poema de cuatro líneas. Si sacaste un oráculo en un templo, busca su número abajo para ver una lectura en español sencillo.",
        "index_cta_text": "¿Tienes una pregunta en el corazón?",
        "index_cta_btn": "Saca tu propio oráculo — la primera lectura completa es gratis",
        "index_title": "Los 100 Oráculos de Guanyin y Sus Significados | Guanyin Love",
        "index_desc": "Los 100 oráculos de Guanyin, del 1 al 100, con un significado en español sencillo. Encuentra el oráculo que sacaste en el templo.",
    },
    "fr": {
        "prefix": "fr/",
        "html_lang": "fr",
        "og_locale": "fr_FR",
        "nav_all": "Les 100 oracles",
        "lot_word": "Lot",
        "tone": {"good": "Plutôt favorable", "mixed": "Bon avec patience", "careful": "Procède avec prudence"},
        "kicker": lambda n: f"Oracle de Guanyin · Oracle {n} sur 100",
        "h1": lambda n: f"Signification de l’Oracle {n} de Guanyin",
        "title": lambda n: f"Signification de l’Oracle {n} de Guanyin – Lecture en Français Simple | Guanyin Love",
        "desc": lambda n, bl: f"Oracle {n} de Guanyin en français simple : {bl}"[:158],
        "in_one_line": "En une ligne",
        "whisper_h2": "Le murmure de Guanyin",
        "zh_h2": "Le poème original",
        "poem_h2": "Le poème en français",
        "cta_strong": "Cet oracle t’a-t-il trouvé pour une raison ?",
        "cta_text": "Pose à Guanyin ta propre question sur l’amour, la carrière ou l’argent.",
        "cta_btn": "Pose ta propre question — ta première lecture complète est gratuite",
        "all_lots": "Tous les oracles",
        "footer": "Uniquement pour l’appréciation culturelle et la réflexion personnelle. Ne remplace aucun avis médical, juridique, financier ou autre avis professionnel. © Guanyin Love",
        "index_kicker": "Oracle de Guanyin",
        "index_h1": "Les 100 Oracles de Guanyin et Leurs Significations",
        "index_intro": "L’oracle traditionnel de Guanyin compte cent oracles numérotés, chacun avec un poème de quatre lignes. Si tu as tiré un oracle dans un temple, trouve son numéro ci-dessous pour une lecture en français simple.",
        "index_cta_text": "Une question te tient à cœur ?",
        "index_cta_btn": "Tire ton propre oracle — la première lecture complète est gratuite",
        "index_title": "Les 100 Oracles de Guanyin et Leurs Significations | Guanyin Love",
        "index_desc": "Les 100 oracles de Guanyin, de 1 à 100, avec une signification en français simple. Retrouve l’oracle que tu as tiré au temple.",
    },
}

def load(suffix):
    fname = lambda base: f"js/{base}{suffix}.js"
    js = r"""
const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);
for(const f of process.argv.slice(1))vm.runInContext(fs.readFileSync(f,'utf8').replace(/^const (\w+)/m,'var $1'),c);
process.stdout.write(JSON.stringify({f:c.FORTUNES_DB,p:c.PLAIN_DB,w:c.WHISPER_DB}));"""
    files = [fname("fortunes"), fname("plain"), fname("whisper")]
    return json.loads(subprocess.check_output(["node", "-e", js, "--"] + files))

def esc(s): return html.escape(s, quote=True)
def lines(s): return "<br>".join(esc(x) for x in s.split("\n"))

CSS = """:root{--ink:#10110f;--paper:#f3eddf;--brass:#c8a96a;--mist:#c7c8bf;--cin:#c5533f}
*{box-sizing:border-box}body{margin:0;background:var(--ink);color:var(--paper);font-family:"Iowan Old Style","Palatino Linotype",Georgia,serif;line-height:1.65}
a{color:var(--brass)}main{max-width:720px;margin:0 auto;padding:32px 20px 64px}
header.top{display:flex;justify-content:space-between;align-items:center;max-width:720px;margin:0 auto;padding:18px 20px;font-family:Avenir,"Segoe UI",system-ui,sans-serif;font-size:14px}
header.top a{text-decoration:none}.brand{font-weight:700;letter-spacing:.04em}
.kicker{font-family:Avenir,"Segoe UI",system-ui,sans-serif;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--mist)}
h1{font-size:34px;line-height:1.2;margin:8px 0 12px}h2{font-size:20px;color:var(--brass);margin-top:36px}
.tone{display:inline-block;border:1px solid var(--brass);border-radius:99px;padding:3px 12px;font-size:13px;font-family:Avenir,"Segoe UI",system-ui,sans-serif}
blockquote{margin:16px 0;padding:16px 20px;border-left:3px solid var(--cin);background:#171815;border-radius:8px}
.zh{font-size:20px;letter-spacing:.08em}.cta{margin-top:40px;padding:24px;border:1px solid rgba(225,201,141,.35);border-radius:16px;text-align:center}
.btn{display:inline-block;margin-top:10px;padding:12px 22px;background:var(--cin);color:#fff;border-radius:99px;text-decoration:none;font-family:Avenir,"Segoe UI",system-ui,sans-serif;font-weight:600}
nav.pn{display:flex;justify-content:space-between;margin-top:32px;font-family:Avenir,"Segoe UI",system-ui,sans-serif;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;padding:0;list-style:none}
.grid a{display:block;padding:12px;border:1px solid rgba(225,201,141,.25);border-radius:12px;text-decoration:none}
.grid small{display:block;color:var(--mist);font-size:12px}
.lang{font-size:12px}.lang a{margin-left:10px}
footer{max-width:720px;margin:0 auto;padding:24px 20px 48px;color:var(--mist);font-size:13px;font-family:Avenir,"Segoe UI",system-ui,sans-serif}"""

def alt_links(path):
    """path like 'lot/3/' or 'lots/' (no locale prefix) -> hreflang alternate <link> tags"""
    tags = []
    for code, loc in LOCALES.items():
        href = f"{SITE}/{loc['prefix']}{path}"
        tags.append(f'  <link rel="alternate" hreflang="{code}" href="{href}">')
    tags.append(f'  <link rel="alternate" hreflang="x-default" href="{SITE}/{path}">')
    return "\n".join(tags)

def page(loc, title, desc, canonical, body, path, jsonld=None):
    ld = f'\n  <script type="application/ld+json">{json.dumps(jsonld, ensure_ascii=False)}</script>' if jsonld else ""
    home = f"/{loc['prefix']}" if loc["prefix"] else "/"
    all_lots_href = f"/{loc['prefix']}lots/"
    lang_nav = " ".join(
        f'<a href="/{l["prefix"]}{path}">{code.upper()}</a>' for code, l in LOCALES.items()
    )
    return f"""<!DOCTYPE html>
<html lang="{loc['html_lang']}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}">
  <link rel="canonical" href="{canonical}">
{alt_links(path)}
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Guanyin Love">
  <meta property="og:locale" content="{loc['og_locale']}">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:url" content="{canonical}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <style>{CSS}</style>
{GA}{ld}
</head>
<body>
<header class="top"><a class="brand" href="{home}">Guanyin Love</a><span><a href="{all_lots_href}">{loc['nav_all']}</a><span class="lang"> · {lang_nav}</span></span></header>
<main>
{body}
</main>
<footer>{loc['footer']}</footer>
</body>
</html>
"""

def build_locale(code, loc, zh):
    suffix = "" if code == "en" else f".{code}"
    d = load(suffix); F = {x["id"]: x for x in d["f"]}; P = d["p"]; W = d["w"]
    assert sorted(F) == list(range(1, 101)), f"{code}: need all 100 lots"
    lot_dir = f"{loc['prefix']}lot"; lots_dir = f"{loc['prefix']}lots"
    os.makedirs(lot_dir, exist_ok=True); os.makedirs(lots_dir, exist_ok=True)
    urls = []
    home_path = ""
    urls.append((home_path, f"{SITE}/{loc['prefix']}"))
    urls.append(("lots/", f"{SITE}/{loc['prefix']}lots/"))
    items = []
    for n in range(1, 101):
        f = F[n]; p = P.get(str(n)) or {}; tone = loc["tone"].get(p.get("tone", "mixed"), loc["tone"]["mixed"])
        bl = p.get("bottomLine", f["meaning"])
        title = loc["title"](n)
        desc = loc["desc"](n, bl)
        path = f"lot/{n}/"
        can = f"{SITE}/{loc['prefix']}{path}"
        zhpoem = zh.get(n)
        zh_html = f'\n<h2>{loc["zh_h2"]}</h2>\n<blockquote class="zh" lang="zh-Hant">{lines(zhpoem)}</blockquote>' if zhpoem else ""
        prev_ = f'<a href="/{loc["prefix"]}lot/{n-1}/">← {loc["lot_word"]} {n-1}</a>' if n > 1 else "<span></span>"
        next_ = f'<a href="/{loc["prefix"]}lot/{n+1}/">{loc["lot_word"]} {n+1} →</a>' if n < 100 else "<span></span>"
        body = f"""<p class="kicker">{loc['kicker'](n)}</p>
<h1>{loc['h1'](n)}</h1>
<span class="tone">{esc(tone)}</span>
<h2>{loc['in_one_line']}</h2>
<p>{esc(f['meaning'])}</p>
<h2>{loc['whisper_h2']}</h2>
<blockquote>{lines(W.get(str(n), f['poem']))}</blockquote>{zh_html}
<h2>{loc['poem_h2']}</h2>
<blockquote>{lines(f['poem'])}</blockquote>
<div class="cta">
  <p><strong>{loc['cta_strong']}</strong><br>{loc['cta_text']}</p>
  <a class="btn" href="/{loc['prefix']}">{loc['cta_btn']}</a>
</div>
<nav class="pn">{prev_}<a href="/{loc['prefix']}lots/">{loc['all_lots']}</a>{next_}</nav>"""
        ld = {"@context": "https://schema.org", "@type": "Article", "headline": loc['h1'](n),
              "description": desc, "url": can, "inLanguage": loc["html_lang"],
              "publisher": {"@type": "Organization", "name": "Guanyin Love"}}
        os.makedirs(f"{lot_dir}/{n}", exist_ok=True)
        open(f"{lot_dir}/{n}/index.html", "w").write(page(loc, title, desc, can, body, path, ld))
        urls.append((path, can))
        items.append(f'<li><a href="/{loc["prefix"]}lot/{n}/">{loc["lot_word"]} {n}<small>{esc(tone)}</small></a></li>')
    body = f"""<p class="kicker">{loc['index_kicker']}</p>
<h1>{loc['index_h1']}</h1>
<p>{loc['index_intro']}</p>
<ul class="grid">
""" + "\n".join(items) + f"""
</ul>
<div class="cta"><p>{loc['index_cta_text']}</p><a class="btn" href="/{loc['prefix']}">{loc['index_cta_btn']}</a></div>"""
    open(f"{lots_dir}/index.html", "w").write(
        page(loc, loc["index_title"], loc["index_desc"], f"{SITE}/{loc['prefix']}lots/", body, "lots/"))
    return urls

def main():
    zh = {}
    if os.path.exists("tools/poems_zh.json"):
        zh = {int(k): v for k, v in json.load(open("tools/poems_zh.json")).items()}
    all_urls = []
    for code, loc in LOCALES.items():
        all_urls += [u for _, u in build_locale(code, loc, zh)]
    today = datetime.date.today().isoformat()
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    sm += [f"  <url><loc>{u}</loc><lastmod>{today}</lastmod></url>" for u in all_urls] + ["</urlset>", ""]
    open("sitemap.xml", "w").write("\n".join(sm))
    open("robots.txt", "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
    print("built", len(all_urls), "urls across", len(LOCALES), "locales")

if __name__ == "__main__":
    main()
