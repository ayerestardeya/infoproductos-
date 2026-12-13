#!/usr/bin/env python3
"""Análisis de competencia Somos Prisma vía API de Apify.

Uso (siempre a través de competencia/run.sh):
  run.sh descubrir            -> busca marcas por hashtag, escribe datos/candidatas.csv
  run.sh analizar [--marcas "a,b"] [--posts 45]
                              -> perfiles, posts 90 días, comentarios top 10,
                                 TikTok, anuncios Meta (español) y páginas de venta
                                 de las marcas en marcas.csv

El token se lee SOLO de la variable de entorno APIFY_TOKEN. Nunca se imprime
ni se escribe en disco. Cada Actor corre con un tope de gasto (maxTotalChargeUsd).
"""
import argparse
import csv
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

BASE = "https://api.apify.com/v2"
RAIZ = Path(__file__).resolve().parent
DATOS = RAIZ / "datos"
MARCAS = RAIZ / "marcas.csv"
HASHTAGS = ["actividadesparaniños", "estimulaciontemprana", "kitimprimible", "montessoriencasa"]
DIAS = 90

# Actors elegidos (ver informe.md, sección Metodología)
A_HASHTAG = "apify~instagram-hashtag-scraper"
A_PERFIL = "apify~instagram-profile-scraper"
A_POSTS = "apify~instagram-post-scraper"
A_COMENT = "apify~instagram-comment-scraper"  # apidojo limita a 10 items en plan gratis
A_TIKTOK = "clockworks~tiktok-profile-scraper"
A_ADS = "apify~facebook-ads-scraper"
A_WEB = "apify~rag-web-browser"


def token():
    t = os.environ.get("APIFY_TOKEN", "").strip()
    if not t:
        sys.exit("Falta la variable de entorno APIFY_TOKEN (no se guarda en el proyecto).")
    return t


def http(method, url, body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("Authorization", f"Bearer {token()}")
    if data is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.loads(r.read().decode() or "null")
    except urllib.error.HTTPError as e:
        # No se imprimen cabeceras (contienen el token), solo el cuerpo del error.
        sys.exit(f"Error HTTP {e.code} en {url.split('?')[0]}: {e.read().decode()[:400]}")


PRESUPUESTO = {"max": 5.0, "gastado": 0.0, "techo_uso": None, "uso_inicio": None}
ANEXAR = {"on": False}


def credito_restante():
    """Crédito del ciclo mensual que queda en la cuenta (plan gratis incluido)."""
    d = http("GET", f"{BASE}/users/me/limits")["data"]
    maximo = d["limits"]["maxMonthlyUsageUsd"]
    usado = d["current"]["monthlyUsageUsd"]
    return maximo - usado, maximo, usado


class SinCredito(Exception):
    pass


def correr(actor, entrada, tope_usd, etiqueta):
    """Corre un Actor con tope de gasto, espera, devuelve los items del dataset.
    Antes revisa el crédito restante y el presupuesto de esta corrida."""
    queda, maximo, usado = credito_restante()
    resto_pres = PRESUPUESTO["max"] - PRESUPUESTO["gastado"]
    print(f"  [crédito] usado {usado:.3f} de {maximo:.2f} USD este ciclo, quedan {queda:.3f}; "
          f"presupuesto de esta corrida restante {resto_pres:.3f}", flush=True)
    if PRESUPUESTO["uso_inicio"] is None:
        PRESUPUESTO["uso_inicio"] = usado
    if PRESUPUESTO["techo_uso"] is not None:
        # el uso de la cuenta se actualiza con retraso: se toma el mayor entre lo que dice
        # la cuenta y lo que esta corrida ya sabe que gastó
        efectivo = max(usado, PRESUPUESTO["uso_inicio"] + PRESUPUESTO["gastado"])
        resto_pres = min(resto_pres, PRESUPUESTO["techo_uso"] - efectivo)
        print(f"  [techo] uso efectivo {efectivo:.3f}, techo {PRESUPUESTO['techo_uso']:.3f}", flush=True)
    if tope_usd > queda or tope_usd > resto_pres:
        raise SinCredito(f"{etiqueta}: necesita hasta {tope_usd:.3f} USD y no alcanza "
                         f"(crédito {queda:.3f}, presupuesto {resto_pres:.3f}). Me detengo.")
    q = urllib.parse.urlencode({"maxTotalChargeUsd": f"{tope_usd:.2f}"})
    run = http("POST", f"{BASE}/acts/{actor}/runs?{q}", entrada)["data"]
    rid = run["id"]
    print(f"  -> {etiqueta}: run {rid} (tope {tope_usd:.2f} USD)", flush=True)
    while run["status"] in ("READY", "RUNNING"):
        time.sleep(10)
        run = http("GET", f"{BASE}/actor-runs/{rid}")["data"]
    costo = costo_real(rid)
    PRESUPUESTO["gastado"] += costo
    registrar_gasto(etiqueta, actor, rid, run["status"], costo)
    print(f"     estado {run['status']}, costo {costo:.3f} USD", flush=True)
    items, off = [], 0
    while True:
        lote = http("GET", f"{BASE}/datasets/{run['defaultDatasetId']}/items?clean=true&format=json&limit=1000&offset={off}")
        items += lote
        if len(lote) < 1000:
            return items
        off += 1000


def costo_real(rid):
    """Costo cobrado: eventos cobrados x precio. Se relee varias veces porque Apify
    actualiza el conteo unos segundos después de terminar la corrida."""
    mejor = 0.0
    for _ in range(4):
        d = http("GET", f"{BASE}/actor-runs/{rid}")["data"]
        precios = ((d.get("pricingInfo") or {}).get("pricingPerEvent") or {}).get("actorChargeEvents") or {}
        cobrado = sum(n * (precios.get(e) or {}).get("eventPriceUsd", 0)
                      for e, n in (d.get("chargedEventCounts") or {}).items())
        mejor = max(mejor, cobrado, d.get("usageTotalUsd") or 0)
        time.sleep(5)
    return mejor


def registrar_gasto(etiqueta, actor, rid, estado, costo):
    p = DATOS / "gastos.csv"
    nuevo = not p.exists()
    with p.open("a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if nuevo:
            w.writerow(["fecha", "paso", "actor", "run_id", "estado", "costo_usd"])
        w.writerow([datetime.now(timezone.utc).isoformat(timespec="seconds"), etiqueta, actor, rid, estado, f"{costo:.4f}"])


def escribir(nombre, filas, columnas):
    p = DATOS / nombre
    anexar = ANEXAR["on"] and p.exists()
    if anexar:
        with p.open(encoding="utf-8") as f:
            columnas = next(csv.reader(f))  # respetar las columnas existentes
    with p.open("a" if anexar else "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=columnas, extrasaction="ignore")
        if not anexar:
            w.writeheader()
        for fila in filas:
            w.writerow({k: ("" if fila.get(k) is None else fila.get(k)) for k in columnas})
    print(f"  guardado {p.relative_to(RAIZ.parent)} ({len(filas)} filas)")


def g(d, *claves):
    """Primer valor no vacío entre varias claves (los Actors varían nombres)."""
    for c in claves:
        cur = d
        for parte in c.split("."):
            cur = cur.get(parte) if isinstance(cur, dict) else None
        if cur not in (None, "", []):
            return cur
    return None


# ---------------------------------------------------------------- descubrir
def descubrir(args):
    tags = [h.strip().lstrip("#") for h in args.hashtags.split(",")] if args.hashtags else HASHTAGS
    items = correr(A_HASHTAG, {"hashtags": tags, "resultsType": "posts", "resultsLimit": args.por_hashtag},
                   0.01 + 0.0027 * args.por_hashtag * len(tags), "descubrir_" + args.salida.replace(".csv", ""))
    cuentas = {}
    for it in items:
        u = g(it, "ownerUsername")
        if not u:
            continue
        c = cuentas.setdefault(u, {"instagram": u, "nombre": g(it, "ownerFullName") or "", "posts_en_muestra": 0,
                                    "likes_sum": 0, "comentarios_sum": 0, "hashtags": set(), "ejemplo_texto": "",
                                    "ejemplo_url": ""})
        c["posts_en_muestra"] += 1
        c["likes_sum"] += g(it, "likesCount") or 0
        c["comentarios_sum"] += g(it, "commentsCount") or 0
        c["hashtags"].update(h.lower() for h in (it.get("hashtags") or []) if h.lower() in [t.lower() for t in tags])
        if not c["ejemplo_texto"]:
            c["ejemplo_texto"] = (g(it, "caption") or "")[:200].replace("\n", " ")
            c["ejemplo_url"] = g(it, "url") or ""
    filas = sorted(cuentas.values(), key=lambda c: (c["posts_en_muestra"], c["likes_sum"]), reverse=True)
    for c in filas:
        c["hashtags"] = " ".join(sorted(c["hashtags"]))
    escribir(args.salida, filas, ["instagram", "nombre", "posts_en_muestra", "likes_sum", "comentarios_sum",
                                       "hashtags", "ejemplo_texto", "ejemplo_url"])


# ---------------------------------------------------------------- analizar
def leer_marcas(filtro):
    with MARCAS.open(encoding="utf-8") as f:
        marcas = [m for m in csv.DictReader(f) if m.get("instagram") or m.get("facebook_pagina")]
    if filtro:
        quiero = {x.strip().lower() for x in filtro.split(",")}
        marcas = [m for m in marcas if (m["instagram"] or "").lower() in quiero or m["nombre"].lower() in quiero]
    if not marcas:
        sys.exit("No hay marcas que analizar (revisa competencia/marcas.csv).")
    return marcas


def comentarios(top, n_posts, por_post):
    """Comentarios de los n_posts con más interacción por marca (que tengan comentarios)."""
    elegidos = []
    for u in sorted({f["usuario"] for f in top}):
        filas = [f for f in top if f["usuario"] == u and int(f["comentarios"] or 0) > 0]
        elegidos += sorted(filas, key=lambda f: int(f["interaccion"]), reverse=True)[:n_posts]
    urls = [f["url"] for f in elegidos if f["url"]]
    if not urls:
        return
    coms = correr(A_COMENT, {"directUrls": urls, "resultsLimit": por_post, "includeNestedComments": False},
                  0.01 + 0.0027 * por_post * len(urls), "ig_comentarios")
    dueño = {f["url"].rstrip("/"): f["usuario"] for f in elegidos}
    filas = []
    for c in coms:
        url = (g(c, "postUrl", "inputUrl") or "").rstrip("/")
        filas.append({"marca": dueño.get(url, ""), "post_url": url,
                      "usuario_comenta": g(c, "ownerUsername", "owner.username"),
                      "fecha": g(c, "timestamp"), "texto": (g(c, "text") or "").replace("\n", " "),
                      "likes": g(c, "likesCount")})
    escribir("instagram_comentarios.csv", filas, ["marca", "post_url", "usuario_comenta", "fecha", "texto", "likes"])


def solo_comentarios(args):
    with (DATOS / "instagram_top10.csv").open(encoding="utf-8") as f:
        comentarios(list(csv.DictReader(f)), args.top_comentarios, args.comentarios_por_post)


PASOS = ["perfiles", "posts", "comentarios", "tiktok", "anuncios", "web"]


def analizar(args):
    marcas = leer_marcas(args.marcas)
    pasos = [x.strip() for x in args.pasos.split(",")] if args.pasos else PASOS
    n = len(marcas)
    usuarios = [m["instagram"] for m in marcas if m["instagram"]]
    desde = (datetime.now(timezone.utc) - timedelta(days=DIAS)).strftime("%Y-%m-%d")
    print(f"Analizando {n} marcas desde {desde} (pasos: {','.join(pasos)}): {', '.join(usuarios)}")

    # 1. Perfiles
    if "perfiles" in pasos:
        perf = correr(A_PERFIL, {"usernames": usuarios}, 0.01 + 0.003 * n, "ig_perfiles")
        escribir("instagram_perfiles.csv", [{
            "usuario": g(p, "username"), "nombre": g(p, "fullName"), "seguidores": g(p, "followersCount"),
            "seguidos": g(p, "followsCount"), "posts_totales": g(p, "postsCount"), "bio": g(p, "biography"),
            "link_bio": g(p, "externalUrl"), "verificada": g(p, "verified"), "categoria": g(p, "businessCategoryName"),
        } for p in perf], ["usuario", "nombre", "seguidores", "seguidos", "posts_totales", "bio", "link_bio",
                           "verificada", "categoria"])
    with (DATOS / "instagram_perfiles.csv").open(encoding="utf-8") as f:
        perfiles = {r["usuario"].lower(): r for r in csv.DictReader(f)}
    seguidores = {u: int(r["seguidores"] or 0) for u, r in perfiles.items()}
    for m in marcas:  # sin página de venta conocida: usar el link de la bio
        if not m.get("pagina_venta") and perfiles.get(m["instagram"].lower(), {}).get("link_bio"):
            m["pagina_venta"] = perfiles[m["instagram"].lower()]["link_bio"]

    # 2. Posts y reels de los últimos 90 días + 10 mejores por marca
    if "posts" in pasos:
        posts = correr(A_POSTS, {"username": usuarios, "resultsLimit": args.posts, "onlyPostsNewerThan": desde,
                                 "dataDetailLevel": "detailedData"}, 0.01 + 0.0028 * args.posts * n, "ig_posts")
        filas_posts = []
        for p in posts:
            likes = g(p, "likesCount") or 0
            likes = 0 if likes < 0 else likes  # -1 = likes ocultos
            com = g(p, "commentsCount") or 0
            u = (g(p, "ownerUsername") or "").lower()
            filas_posts.append({
                "usuario": u, "fecha": g(p, "timestamp"), "tipo": g(p, "productType", "type"), "url": g(p, "url"),
                "texto": (g(p, "caption") or "").replace("\n", " "), "hashtags": " ".join(p.get("hashtags") or []),
                "likes": likes, "comentarios": com, "vistas": g(p, "videoViewCount", "videoPlayCount"),
                "interaccion": likes + com,
                "tasa_interaccion_pct": round(100 * (likes + com) / seguidores[u], 2) if seguidores.get(u) else "",
                "likes_ocultos": (g(p, "likesCount") or 0) < 0,
            })
        escribir("instagram_posts.csv", filas_posts, ["usuario", "fecha", "tipo", "url", "texto", "hashtags", "likes",
                                                      "comentarios", "vistas", "interaccion", "tasa_interaccion_pct",
                                                      "likes_ocultos"])
        top = []
        for u in {f["usuario"] for f in filas_posts}:
            top += sorted([f for f in filas_posts if f["usuario"] == u], key=lambda f: f["interaccion"], reverse=True)[:10]
        escribir("instagram_top10.csv", top, ["usuario", "fecha", "tipo", "url", "texto", "likes", "comentarios",
                                              "vistas", "interaccion", "tasa_interaccion_pct"])
        if "comentarios" in pasos:
            comentarios(top, args.top_comentarios, args.comentarios_por_post)

    # 4. TikTok: los 30 videos más recientes de cada marca con usuario en marcas.csv
    tt = [m["tiktok"].lstrip("@") for m in marcas if m.get("tiktok")]
    if "tiktok" in pasos and tt:
        vids = correr(A_TIKTOK, {"profiles": tt, "resultsPerPage": 30, "profileScrapeSections": ["videos"],
                                 "profileSorting": "latest", "excludePinnedPosts": False},
                      0.01 + 0.0032 * 30 * len(tt), "tiktok")
        escribir("tiktok.csv", [{
            "usuario": g(v, "authorMeta.name"), "seguidores": g(v, "authorMeta.fans"), "fecha": g(v, "createTimeISO"),
            "url": g(v, "webVideoUrl"), "texto": (g(v, "text") or "").replace("\n", " "),
            "hashtags": " ".join(h.get("name", "") for h in (v.get("hashtags") or []) if isinstance(h, dict)),
            "likes": g(v, "diggCount"), "comentarios": g(v, "commentCount"), "vistas": g(v, "playCount"),
            "compartidos": g(v, "shareCount"), "guardados": g(v, "collectCount"),
        } for v in vids], ["usuario", "seguidores", "fecha", "url", "texto", "hashtags", "likes", "comentarios",
                           "vistas", "compartidos", "guardados"])

    # 5. Anuncios Meta: solo por página de Facebook (URL de página o de Biblioteca con view_all_page_id)
    urls_ads = [{"url": m["facebook_pagina"]} for m in marcas if m.get("facebook_pagina")]
    if "anuncios" in pasos and urls_ads:
        ads = correr(A_ADS, {"startUrls": urls_ads, "resultsLimit": args.anuncios_por_pagina, "activeStatus": "active"},
                     0.01 + 0.0059 * args.anuncios_por_pagina * len(urls_ads), "meta_anuncios")
        hoy = datetime.now(timezone.utc)
        filas_ads = []
        for a in ads:
            ini = g(a, "startDateFormatted")
            dias = ""
            if ini:
                try:
                    dias = (hoy - datetime.fromisoformat(ini.replace("Z", "+00:00"))).days
                except ValueError:
                    pass
            filas_ads.append({
                "pagina": g(a, "pageName", "snapshot.page_name"), "id_pagina": g(a, "pageID", "pageId"),
                "id_anuncio": g(a, "adArchiveID", "adArchiveId"), "activo": g(a, "isActive"), "inicio": ini,
                "dias_activo": dias, "mas_de_30_dias": dias != "" and dias > 30,
                "variantes": g(a, "collationCount"),
                "formato": g(a, "snapshot.displayFormat", "snapshot.display_format"),
                "titulo": g(a, "snapshot.title", "snapshot.cards.0.title"),
                "texto": (g(a, "snapshot.body.text", "snapshot.cards.0.body") or "").replace("\n", " "),
                "llamado": g(a, "snapshot.ctaText", "snapshot.cta_text"),
                "destino": g(a, "snapshot.linkUrl", "snapshot.link_url", "snapshot.cards.0.linkUrl"),
                "plataformas": " ".join(g(a, "publisherPlatform") or []), "fuente": g(a, "inputUrl", "url"),
            })
        escribir("meta_anuncios.csv", filas_ads, ["pagina", "id_pagina", "id_anuncio", "activo", "inicio",
                                                  "dias_activo", "mas_de_30_dias", "variantes", "formato", "titulo",
                                                  "texto", "llamado", "destino", "plataformas", "fuente"])

    # 6. Páginas de venta (texto completo en datos/paginas_venta/)
    if "web" in pasos:
        carpeta = DATOS / "paginas_venta"
        carpeta.mkdir(exist_ok=True)
        filas_web = []
        for m in marcas:
            if not m.get("pagina_venta"):
                continue
            res = correr(A_WEB, {"query": m["pagina_venta"], "maxResults": 1, "outputFormats": ["markdown"]},
                         0.05, f"web_{m['instagram']}")
            md = (res[0].get("markdown") if res else "") or ""
            archivo = carpeta / f"{re.sub(r'[^a-z0-9_]+', '_', m['instagram'].lower())}.md"
            archivo.write_text(md, encoding="utf-8")
            precios = sorted(set(re.findall(r"(?:US\$|USD|\$|CLP|MXN|€)\s?\d[\d.,]*", md)))[:15]
            filas_web.append({"marca": m["nombre"], "url": m["pagina_venta"], "caracteres": len(md),
                              "precios_detectados": " | ".join(precios), "archivo": archivo.name})
        escribir("paginas_venta.csv", filas_web, ["marca", "url", "caracteres", "precios_detectados", "archivo"])


def mas_comentarios(args):
    """Comentarios extra de los reels con más vistas (los de 'cosas de casa' se eligen con --urls)."""
    with (DATOS / "instagram_comentarios.csv").open(encoding="utf-8") as f:
        ya = {r["post_url"].rstrip("/") for r in csv.DictReader(f)}
    with (DATOS / "instagram_posts.csv").open(encoding="utf-8") as f:
        posts = {r["url"].rstrip("/"): r for r in csv.DictReader(f)}
    urls = [u.strip().rstrip("/") for u in args.urls.split(",") if u.strip()]
    urls = [u for u in urls if u not in ya][: args.max_posts]
    if not urls:
        return
    coms = correr(A_COMENT, {"directUrls": urls, "resultsLimit": args.comentarios_por_post,
                             "includeNestedComments": False},
                  0.01 + 0.0027 * args.comentarios_por_post * len(urls), "ig_comentarios_extra")
    filas = []
    for c in coms:
        url = (g(c, "postUrl", "inputUrl") or "").rstrip("/")
        filas.append({"marca": posts.get(url, {}).get("usuario", ""), "post_url": url,
                      "usuario_comenta": g(c, "ownerUsername", "owner.username"), "fecha": g(c, "timestamp"),
                      "texto": (g(c, "text") or "").replace("\n", " "), "likes": g(c, "likesCount")})
    escribir("instagram_comentarios.csv", filas, ["marca", "post_url", "usuario_comenta", "fecha", "texto", "likes"])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    d = sub.add_parser("descubrir")
    d.add_argument("--por-hashtag", type=int, default=50)
    d.add_argument("--hashtags", default="", help="separados por coma (por defecto los 4 de LatAm)")
    d.add_argument("--salida", default="candidatas.csv")
    a = sub.add_parser("analizar")
    a.add_argument("--marcas", default="", help="usuarios o nombres separados por coma (por defecto, todas)")
    a.add_argument("--posts", type=int, default=45, help="máximo de posts por marca en 90 días")
    a.add_argument("--pasos", default="", help="perfiles,posts,comentarios,tiktok,anuncios,web (por defecto todos)")
    a.add_argument("--anuncios-por-pagina", type=int, default=10)
    x = sub.add_parser("mas-comentarios", help="comentarios extra de posts dados (URLs separadas por coma)")
    x.add_argument("--urls", required=True)
    x.add_argument("--max-posts", type=int, default=6)
    x.add_argument("--comentarios-por-post", type=int, default=25)
    for p in (d, a, x):
        p.add_argument("--anexar", action="store_true", help="agregar filas a los CSV existentes en vez de reemplazarlos")
        p.add_argument("--techo-uso", type=float, default=None,
                       help="uso mensual máximo de la cuenta (USD); se detiene antes de pasarlo")
    for p in (d, a, x):
        p.add_argument("--presupuesto", type=float, default=5.0,
                       help="USD máximos para esta corrida (además del crédito restante de la cuenta)")
    c = sub.add_parser("comentarios", help="solo comentarios, a partir de datos/instagram_top10.csv")
    for p in (a, c):
        p.add_argument("--top-comentarios", type=int, default=5, help="posts por marca de los que traer comentarios")
        p.add_argument("--comentarios-por-post", type=int, default=10)
    c.add_argument("--presupuesto", type=float, default=5.0)
    args = ap.parse_args()
    PRESUPUESTO["max"] = args.presupuesto
    PRESUPUESTO["techo_uso"] = getattr(args, "techo_uso", None)
    ANEXAR["on"] = getattr(args, "anexar", False)
    DATOS.mkdir(parents=True, exist_ok=True)
    try:
        {"descubrir": descubrir, "analizar": analizar, "comentarios": solo_comentarios,
         "mas-comentarios": mas_comentarios}[args.cmd](args)
    except SinCredito as e:
        sys.exit(f"DETENIDO: {e}\nGastado en esta corrida: {PRESUPUESTO['gastado']:.3f} USD")
    print(f"Gastado en esta corrida: {PRESUPUESTO['gastado']:.3f} USD")


if __name__ == "__main__":
    main()
