
(function () {
  "use strict";

  const PAGINA = document.body.dataset.pagina || "inicio";
  let idioma = "es";
  let filtro = "todas";
  let consulta = "";
  let noticiasAbiertas = false;
  const VISIBLES = 5;

  try {
    const g = localStorage.getItem("idioma");
    if (g === "es" || g === "en") idioma = g;
  } catch (e) { /* almacenamiento no disponible */ }

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = () => TEXTOS[idioma];
  const loc = (v) => (v && typeof v === "object" ? (v[idioma] || v.es || "") : (v || ""));
  const externo = (u) => /^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "";
  const sinCorte = (txt) => esc(txt).replace(/(\S+-\S+)/g, '<span class="a">$1</span>');

  function iniciales(nombre) {
    const p = nombre.replace(/^(Dr|Dra|Mtro|Mtra|Ing)\.?\s+/i, "").split(/\s+/);
    const ultimo = p[p.length - 1] || "";
    const apellido = ultimo.includes("-") ? ultimo : (p.length > 2 ? p[p.length - 2] : ultimo);
    return ((p[0] || "")[0] + (apellido || "")[0]).toUpperCase();
  }

  function enlacesPerfil() {
    const t = T(), e = PERFIL.enlaces, l = [];
    if (PERFIL.correo) l.push([t.correo, "mailto:" + PERFIL.correo]);
    if (e.scholar) l.push(["Google Scholar", e.scholar]);
    if (e.orcid) l.push(["ORCID", e.orcid]);
    if (e.researchgate) l.push(["ResearchGate", e.researchgate]);
    if (e.github) l.push(["GitHub", e.github]);
    return l;
  }
  const chips = (lista) => lista.map(([n, u]) => `<li><a href="${esc(u)}"${externo(u)}>${esc(n)}</a></li>`).join("");

  function pintarBarra() {
    const n = T().nav;
    const items = [["inicio", "index.html"], ["publicaciones", "publicaciones.html"], ["tesistas", "tesistas.html"], ["contacto", "index.html#contacto"]];
    $("#barra").innerHTML = `<div class="contenedor barra-interior">
      <a class="marca" href="index.html">${esc(PERFIL.nombreCorto)}</a>
      <nav aria-label="Secciones">${items.map(([k, h]) =>
        `<a href="${h}"${k === PAGINA ? ' aria-current="page"' : ""}>${esc(n[k])}</a>`).join("")}</nav>
      <div class="idioma" role="group" aria-label="Idioma / Language">
        <button type="button" data-lang="es" aria-pressed="${idioma === "es"}">ES</button>
        <button type="button" data-lang="en" aria-pressed="${idioma === "en"}">EN</button>
      </div></div>`;
    document.querySelectorAll(".idioma button").forEach((b) => b.addEventListener("click", () => {
      idioma = b.dataset.lang;
      try { localStorage.setItem("idioma", idioma); } catch (e) { /* ignorar */ }
      pintarTodo();
    }));
  }

  function pintarPie() {
    $("#pie").innerHTML = `© ${new Date().getFullYear()} ${esc(PERFIL.grado)} ${esc(PERFIL.nombre)} · TecNM/CENIDET · ${esc(T().actualizado)}: ${esc(PERFIL.metricas.fecha[idioma])}`;
  }

  function pintarInicio() {
    const t = T();
    const foto = $("#foto");
    if (PERFIL.foto) { foto.style.backgroundImage = `url("${PERFIL.foto}")`; foto.textContent = ""; }
    else foto.textContent = iniciales(PERFIL.nombre);

    $("#nombre").innerHTML = sinCorte(`${PERFIL.grado} ${PERFIL.nombre}`);
    $("#cargo").textContent = t.cargo;
    $("#adscripciones").innerHTML = t.adscripciones.map((a) => `<li>${esc(a)}</li>`).join("") +
      `<li class="lugar">${esc(t.lugar)}</li>`;
    $("#enlaces-perfil").innerHTML = chips(enlacesPerfil());

    $("#bio").innerHTML = t.bio.map((p) => `<p>${esc(p)}</p>`).join("") +
      `<p><strong>${esc(t.interesesEtiqueta)}</strong> ${esc(t.intereses)}</p>`;

    $("#aviso").innerHTML = `<p>${esc(t.aviso)} <a href="${esc(PERFIL.posgradoUrl)}"${externo(PERFIL.posgradoUrl)}>${esc(t.avisoEnlace)} →</a></p>`;

    $("#t-noticias").textContent = t.noticias;
    const lista = noticiasAbiertas ? NOTICIAS : NOTICIAS.slice(0, VISIBLES);
    const conFormato = (s) => esc(s).replace(/&lt;(\/?)(i|b|em|strong)&gt;/g, "<$1$2>");
    $("#noticias").innerHTML = lista.map((n) => {
      const txt = conFormato(n[idioma] || n.es);
      return `<li><span class="fecha">${esc(loc(n.fecha))}</span><span>${n.enlace ? `<a href="${esc(n.enlace)}"${externo(n.enlace)}>${txt}</a>` : txt}</span></li>`;
    }).join("");
    const vm = $("#ver-mas");
    vm.hidden = NOTICIAS.length <= VISIBLES;
    vm.textContent = noticiasAbiertas ? t.verMenos : t.verMas;
    vm.onclick = () => { noticiasAbiertas = !noticiasAbiertas; pintarInicio(); };

    $("#t-contacto").textContent = t.contacto;
    const c = [];
    if (PERFIL.correo) c.push([t.correo, `<a href="mailto:${esc(PERFIL.correo)}">${esc(PERFIL.correo)}</a>`]);
    c.push([t.oficina, esc(t.direccion)]);
    const perf = enlacesPerfil().filter(([n]) => n !== t.correo);
    if (perf.length) c.push([t.perfiles, perf.map(([n, u]) => `<a href="${esc(u)}"${externo(u)}>${esc(n)}</a>`).join(" · ")]);
    $("#contacto-datos").innerHTML = c.map(([h, v]) => `<div><h3>${esc(h)}</h3><p>${v}</p></div>`).join("");
  }

  function resaltarAutor(autores) {
    return autores.split(/,\s*/).map((a) =>
      /Fuentes[- ]?Pacheco/i.test(a) ? `<b class="a">${esc(a)}</b>` : `<span class="a">${esc(a)}</span>`
    ).join(", ");
  }
  const citaTexto = (p) =>
    `${p.autores} (${p.anio}). ${p.titulo}. ${p.revista}${p.detalle ? ", " + p.detalle : ""}.`;

  function pintarPublicaciones() {
    const t = T();
    $("#t-pagina").textContent = t.pubsTitulo;
    $("#chips-pubs").innerHTML = chips(enlacesPerfil().filter(([n]) => n === "Google Scholar" || n === "ORCID"));
    $("#metricas").textContent = t.metricasLinea(PERFIL.metricas);
    document.querySelectorAll("#filtros button").forEach((b) => {
      b.textContent = t.filtros[b.dataset.filtro];
      b.setAttribute("aria-pressed", String(b.dataset.filtro === filtro));
    });
    $("#buscar").placeholder = t.buscar;
    $("#buscar").setAttribute("aria-label", t.buscar);
    pintarListaPubs();
  }

  function pintarListaPubs() {
    const t = T();
    const q = consulta.trim().toLowerCase();
    const lista = PUBLICACIONES.filter((p) =>
      (filtro === "todas" || p.tipo === filtro) &&
      (!q || [p.titulo, p.autores, p.revista, p.sigla, p.anio].join(" ").toLowerCase().includes(q)));
    if (!lista.length) { $("#lista-pubs").innerHTML = `<p class="nota">${esc(t.sinResultados)}</p>`; return; }

    const hayImagenes = PUBLICACIONES.some((p) => p.imagen);
    const anios = [...new Set(lista.map((p) => p.anio))].sort((a, b) => b - a);
    $("#lista-pubs").innerHTML = anios.map((anio) => {
      const items = lista.filter((p) => p.anio === anio).map((p) => {
        const i = PUBLICACIONES.indexOf(p);
        const venue = esc(p.revista) + (p.detalle ? ", " + esc(p.detalle) : "") + (p.editorial ? ` · ${esc(p.editorial)}` : "");
        const botones = [
          [t.articulo, p.enlace], [t.pdf, p.pdf], [t.codigo, p.codigo], [t.proyecto, p.proyecto],
        ].filter(([, u]) => u).map(([n, u]) => `<a class="boton" href="${esc(u)}"${externo(u)}>${esc(n)}</a>`).join("");
        const copia = p.bibtex
          ? `<button type="button" class="boton" data-bib="${i}">${esc(t.copiarBibtex)}</button>`
          : `<button type="button" class="boton" data-cita="${i}">${esc(t.copiarCita)}</button>`;
        const citas = p.citas > 0 ? `<span class="citas${p.citas >= 50 ? " destacado" : ""}">${esc(t.citado(p.citas))}</span>` : "";
        const premio = p.premio ? `<span class="premio">${esc(loc(p.premio))}</span>` : "";

        const lado = p.imagen
          ? `<div class="miniatura"><img src="${esc(p.imagen)}" alt="" loading="lazy"><span class="sigla ${p.tipo}">${esc(p.sigla)}</span></div>`
          : hayImagenes
            ? `<div class="miniatura vacia" title="${esc(p.revista)}"><span class="sigla ${p.tipo}">${esc(p.sigla)}</span><span class="vacia-nombre">${esc(p.revista)}</span></div>`
            : `<span class="sigla ${p.tipo}" title="${esc(p.revista)}">${esc(p.sigla)}</span>`;
        return `<li class="pub${hayImagenes ? " con-imagen" : ""}">${lado}
          <div class="pub-cuerpo">
            <a class="pub-titulo" href="${esc(p.enlace)}"${externo(p.enlace)}>${esc(p.titulo)}</a>
            <div class="pub-autores">${resaltarAutor(p.autores)}</div>
            <div class="pub-venue">${venue}</div>
            <div class="pub-acciones">${botones}${copia}${citas}${premio}</div>
          </div></li>`;
      }).join("");
      return `<h2 class="anio">${anio}</h2><ol class="pubs">${items}</ol>`;
    }).join("");
  }

  function copiar(texto, boton) {
    const listo = () => {
      const o = boton.textContent; boton.textContent = T().copiada;
      setTimeout(() => { boton.textContent = o; }, 1500);
    };
    const respaldo = () => {
      const ta = document.createElement("textarea");
      ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); listo(); } catch (e) { /* sin portapapeles */ }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(listo, respaldo);
    else respaldo();
  }

  function tarjeta(s) {
    const t = T();
    const foto = s.foto
      ? `<img class="retrato" src="${esc(s.foto)}" alt="${esc(s.nombre)}" loading="lazy">`
      : `<div class="retrato vacio" aria-hidden="true">${esc(iniciales(s.nombre))}</div>`;
    const lineas = [];
    if (s.estado === "egresado") {
      lineas.push(esc(t.nivelEgreso[s.nivel] || "") + (s.egreso ? ` · ${esc(t.egreso)} ${esc(s.egreso)}` : ""));
    } else if (s.desde) lineas.push(`${esc(t.desde)} ${esc(s.desde)}`);

    const e = s.enlaces || {};
    const enl = [[e.orcid, "ORCID"], [e.scholar, "Google Scholar"], [e.correo && "mailto:" + e.correo, t.correo],
      [e.github, "GitHub"], [e.linkedin, "LinkedIn"], [e.sitio, "Web"]]
      .filter(([u]) => u).map(([u, n]) => `<li><a href="${esc(u)}"${externo(u)}>${esc(n)}</a></li>`).join("");

    const tema = loc(s.tema), desc = loc(s.descripcion);
    return `<article class="tesista">
      ${s.ejemplo ? `<span class="ejemplo">${esc(t.ejemplo)}</span>` : ""}
      ${foto}
      <h3>${sinCorte(s.nombre)}</h3>
      ${lineas.filter(Boolean).map((l) => `<p class="meta">${l}</p>`).join("")}
      ${enl ? `<ul class="chips chips-t">${enl}</ul>` : ""}
      ${tema ? `<p class="tema"><span>${esc(t.tema)}:</span> ${esc(tema)}</p>` : ""}
      ${desc ? `<p class="descripcion">${esc(desc)}</p>` : ""}
    </article>`;
  }

  function pintarTesistas() {
    const t = T();
    $("#t-pagina").textContent = t.grupoTitulo;
    $("#intro").textContent = t.grupoIntro;
    const grupos = [
      ["doctorado", TESISTAS.filter((s) => s.estado !== "egresado" && s.nivel === "doctorado")],
      ["maestria", TESISTAS.filter((s) => s.estado !== "egresado" && s.nivel === "maestria")],
      ["licenciatura", TESISTAS.filter((s) => s.estado !== "egresado" && s.nivel === "licenciatura")],
      ["egresados", TESISTAS.filter((s) => s.estado === "egresado")],
    ].filter(([, l]) => l.length);
    $("#grupo").innerHTML = grupos.length
      ? grupos.map(([k, l]) => `<h2 class="seccion">${esc(t.secciones[k])}</h2><div class="rejilla">${l.map(tarjeta).join("")}</div>`).join("")
      : `<p class="nota">${esc(t.sinTesistas)}</p>`;
  }

  function pintarTodo() {
    document.documentElement.lang = idioma;
    pintarBarra();
    if (PAGINA === "inicio") pintarInicio();
    if (PAGINA === "publicaciones") pintarPublicaciones();
    if (PAGINA === "tesistas") pintarTesistas();
    pintarPie();
  }

  if (PAGINA === "publicaciones") {
    document.querySelectorAll("#filtros button").forEach((b) =>
      b.addEventListener("click", () => { filtro = b.dataset.filtro; pintarPublicaciones(); }));
    $("#buscar").addEventListener("input", (e) => { consulta = e.target.value; pintarListaPubs(); });
    $("#lista-pubs").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-cita],button[data-bib]");
      if (!b) return;
      const p = PUBLICACIONES[+(b.dataset.cita ?? b.dataset.bib)];
      copiar(b.dataset.bib ? p.bibtex : citaTexto(p), b);
    });
  }

  pintarTodo();
})();
