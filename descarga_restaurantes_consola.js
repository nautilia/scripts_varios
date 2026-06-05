(async () => {
  /*
    Pega aquí debajo todas las URLs del txt, una por línea.
    Puedes dejar saltos de línea, espacios y duplicados: el script los limpiará.
  */
  const URLS_TXT = `
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130214064/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130216373/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130217445/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130218007/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130220820/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130221296/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130222554/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130223283/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130252934/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130253447/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130782247/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130814357/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130815548/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130815801/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130816210/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130816452/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130816690/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130817224/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130817776/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130818054/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130819085/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130820088/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130820340/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130820469/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130822260/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130822412/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130822638/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130822739/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130822832/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130822962/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823069/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823138/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823257/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823343/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823395/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823436/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823455/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823485/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823535/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130823575/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130835218/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130835389/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130835596/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130835769/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130835869/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130836150/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130839384/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130839920/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130840275/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130840433/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130840625/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130840936/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130841114/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130841426/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130841526/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130841700/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130841889/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130842062/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130842333/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130842507/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130843426/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130843502/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130843669/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130843941/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130844152/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130847113/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130847238/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130847425/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130847621/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130848096/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130848260/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130848464/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130848648/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130848737/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130848863/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130849442/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130849468/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130849484/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130849490/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130867115/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130867343/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130867718/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130867957/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130868364/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130868718/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130958123/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130958763/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130959260/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130959405/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130959801/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130960881/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130961118/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130961475/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130961779/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130962128/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130962727/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130963097/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130963722/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130964089/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130965294/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130966279/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130967165/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130968680/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130969624/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130970621/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130970901/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130971463/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130973038/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130973559/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130973801/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130974116/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130974366/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130977701/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130978070/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130979162/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130979702/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130980303/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130982609/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130983242/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/130983756/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131002407/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131002814/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131003498/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131003915/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131004321/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131004723/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131005375/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131007000/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131008393/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131008629/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131010090/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131010456/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131017162/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131018648/master
https://cms.prensaiberica.es/api/zeta/front/content/article/preview/131019169/master
`;

  const urls = [...new Set(
    URLS_TXT
      .split(/\s+/)
      .map(u => u.trim())
      .filter(u => /^https?:\/\//i.test(u))
  )];

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  function csvEscape(value) {
    const s = value == null ? "" : String(value);
    return `"${s.replace(/"/g, '""')}"`;
  }

  function cleanText(value) {
    return (value || "")
      .replace(/\s+/g, " ")
      .replace(/\u00a0/g, " ")
      .trim();
  }

  function collectStringsDeep(obj, out = []) {
    if (typeof obj === "string") {
      out.push(obj);
    } else if (Array.isArray(obj)) {
      obj.forEach(item => collectStringsDeep(item, out));
    } else if (obj && typeof obj === "object") {
      Object.values(obj).forEach(value => collectStringsDeep(value, out));
    }
    return out;
  }

  function htmlFromResponseText(text) {
    // Si la URL devuelve HTML directamente
    if (/<html|<div|<article|<picture|ft-mol-boxInfo/i.test(text)) {
      return text;
    }

    // Si la URL devuelve JSON con fragmentos HTML dentro
    try {
      const json = JSON.parse(text);
      const strings = collectStringsDeep(json);

      const htmlish = strings
        .filter(s => /<h2|<p|<picture|ft-mol-boxInfo|srcset|<img/i.test(s))
        .join("\n");

      return htmlish || text;
    } catch {
      return text;
    }
  }

function absolutizeUrl(url) {
  if (!url) return "";
  if (url.startsWith("//")) return location.protocol + url;
  if (url.startsWith("/clip/")) return "https://estaticos-cdn.prensaiberica.es" + url;
  if (url.startsWith("/")) return location.origin + url;
  return url;
}

function getImage1200Jpg(doc) {
  const source1200 = doc.querySelector(
    'picture source[type="image/jpeg"][width="1200"], picture source[type="image/jpg"][width="1200"]'
  );

  if (source1200) {
    const srcset = source1200.getAttribute("srcset") || "";
    const firstUrl = srcset.split(",")[0].trim().split(/\s+/)[0];
    if (/\.jpe?g(\?|$)/i.test(firstUrl)) return absolutizeUrl(firstUrl);
  }

  const img1200 = doc.querySelector('picture img[width="1200"]');
  if (img1200?.getAttribute("src")) {
    const src = img1200.getAttribute("src");
    if (/\.jpe?g(\?|$)/i.test(src)) return absolutizeUrl(src);
  }

  const jpgCandidates = [...doc.querySelectorAll("img, source")]
    .map(el => el.getAttribute("src") || el.getAttribute("srcset") || "")
    .map(src => src.split(",")[0].trim().split(/\s+/)[0])
    .filter(src => /\.jpe?g(\?|$)/i.test(src));

  const preferred =
    jpgCandidates.find(src => /_default_|alta-libre|discover-aspect-ratio/i.test(src)) ||
    jpgCandidates[0] ||
    "";

  return absolutizeUrl(preferred);
}

function startsWithPreci(text) {
  return /^preci/i.test(cleanText(text));
}

function startsWithHttp(text) {
  return /^https?:\/\//i.test(cleanText(text));
}

function cleanUrl(url) {
  return cleanText(url)
    .replace(/%20/gi, "")
    .replace(/\s+$/g, "")
    .trim();
}

function extractRestaurant(doc, pageUrl) {
  function selectBestBox(doc) {
    const boxes = [
      ...doc.querySelectorAll(
        '.ft-mol-boxInfo.ft-mol-boxInfo--richtext[data-aida-breakdown], .ft-mol-boxInfo.ft-mol-boxInfo--richtext'
      )
    ];

    if (!boxes.length) return null;

    return boxes
      .map(box => {
        const txt = cleanText(box.textContent);
        let score = 0;

        if (/\bpreci/i.test(txt)) score += 5;
        if ([...box.querySelectorAll("a")].some(a => startsWithHttp(a.href) || startsWithHttp(a.textContent))) score += 3;
        if (box.querySelector("h2")) score += 1;
        if (box.querySelector("p strong")) score += 1;
        if (/^tel[:\s]/i.test(txt) || /\btel[:\s]/i.test(txt)) score += 1;

        return { box, score };
      })
      .sort((a, b) => b.score - a.score)[0].box;
  }

  const box = selectBestBox(doc);
  const ps = [...(box?.querySelectorAll("p") || [])];

  const h2Name = cleanText(box?.querySelector("h2")?.textContent || "");

  const strongName = cleanText(
    ps.find(p => {
      const text = cleanText(p.textContent);
      const hasStrong = !!p.querySelector("strong");
      const hasLink = !!p.querySelector("a");

      return (
        hasStrong &&
        !hasLink &&
        !/^tel[:\s]/i.test(text) &&
        !startsWithPreci(text) &&
        !startsWithHttp(text)
      );
    })?.textContent || ""
  );

  const titleFallback = cleanText(doc.querySelector("h1")?.textContent || "")
    .replace(/\s*[:|–-].*$/, "");

  const nombre = h2Name || strongName || titleFallback;

  const telefono = cleanText(
    ps.find(p => /^tel[:\s]/i.test(cleanText(p.textContent)))?.textContent || ""
  ).replace(/^tel[:\s]*/i, "");

  const web = [
    ...new Set(
      [...(box?.querySelectorAll("a") || [])]
        .map(a => {
          const href = cleanUrl(a.getAttribute("href") || "");
          const text = cleanUrl(a.textContent || "");

          if (startsWithHttp(text)) return text;
          if (startsWithHttp(href)) return href;

          return "";
        })
        .filter(Boolean)
    )
  ].join(" / ");

  const precio = cleanText(
    ps.find(p => startsWithPreci(p.textContent))?.textContent || ""
  );

  const direccion = cleanText(
    ps.find(p => {
      const t = cleanText(p.textContent);

      if (!t) return false;
      if (t === nombre) return false;
      if (/^tel[:\s]/i.test(t)) return false;
      if (startsWithPreci(t)) return false;
      if (startsWithHttp(t)) return false;
      if (p.querySelector("a")) return false;

      return true;
    })?.textContent || ""
  );

  const imagen = getImage1200Jpg(doc);

  return {
    nombre,
    direccion,
    telefono,
    web,
    precio,
    imagen,
    url_noticia: pageUrl
  };
}

  async function fetchAndExtract(url, index, total) {
    console.log(`[${index + 1}/${total}] Leyendo: ${url}`);

    const res = await fetch(url, {
      credentials: "include",
      cache: "no-store"
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }

    const text = await res.text();
    const html = htmlFromResponseText(text);
    const doc = new DOMParser().parseFromString(html, "text/html");

    return extractRestaurant(doc, url);
  }

  const rows = [];
  const errors = [];

  for (let i = 0; i < urls.length; i++) {
    try {
      const row = await fetchAndExtract(urls[i], i, urls.length);
      rows.push(row);
    } catch (err) {
      console.error(`Error en ${urls[i]}`, err);
      errors.push({
        url: urls[i],
        error: err.message
      });
    }

    // Pequeña pausa para no machacar el CMS
    await sleep(250);
  }

  const header = [
    "nombre",
    "direccion",
    "telefono",
    "web",
    "precio",
    "imagen",
    "url_noticia"
  ];

  const csv = [
    header.join(","),
    ...rows.map(row => header.map(col => csvEscape(row[col])).join(","))
  ].join("\n");

  const blob = new Blob(["\ufeff" + csv], {
    type: "text/csv;charset=utf-8"
  });

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "restaurantes_extraidos.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();

  console.table(rows);

  if (errors.length) {
    console.warn("Algunas URLs han fallado:", errors);
    console.table(errors);
  }

  console.log(`Hecho. Restaurantes extraídos: ${rows.length}. Errores: ${errors.length}.`);
})();
