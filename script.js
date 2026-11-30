/* ============ CONFIGURAÇÃO ============ */
const CONFIG = {
  whatsapp: "5577999712671",
  mensagem:
    "Olá, Fernanda! Vim pelo site e quero saber mais sobre os seus serviços.",
  // true mostra os avisos "Exemplo". Mude para false quando trocar tudo pelo conteúdo real.
  modoExemplo: true,
};

/* ============ CONTEÚDO ============ */
const PERFIL = {
  src: "img/fernanda.jpg",
  alt: "Fernanda A2 de blazer escuro e vestido vermelho, lendo um livro de vendas",
};

const FOTOS = [
  {
    r: "4/5",
    titulo: "Ensaio para profissional de saúde",
    cat: "Profissional",
    src: "",
  },
  {
    r: "1/1",
    titulo: "Foto de produto para loja de joias",
    cat: "Produto",
    src: "",
  },
  { r: "4/5", titulo: "Cobertura de evento", cat: "Evento", src: "" },
  { r: "3/4", titulo: "Bastidores da gravação", cat: "Bastidores", src: "" },
  {
    r: "1/1",
    titulo: "Ensaio de marca pessoal",
    cat: "Marca pessoal",
    src: "",
  },
  {
    r: "4/5",
    titulo: "Pratos e ambiente do restaurante",
    cat: "Gastronomia",
    src: "",
  },
  { r: "3/4", titulo: "Fachada e vitrine da loja", cat: "Varejo", src: "" },
  { r: "1/1", titulo: "Lançamento de coleção", cat: "Moda", src: "" },
];

const VIDEOS = [
  {
    dur: "0:11",
    titulo: "Sem edição é só comida. Com edição, vira experiência",
    cat: "Gastronomia",
    poster: "img/sem-edicao.jpg",
    src: "videos/sem-edicao.mp4",
  },
  {
    dur: "0:23",
    titulo: "Decidi não nichar: cirurgia, dentista, agro e mais",
    cat: "Reels",
    poster: "img/nichar.jpg",
    src: "videos/nichar.mp4",
  },
  {
    dur: "1:05",
    titulo: "Campanha de lotes: um ano de parcelas pagas",
    cat: "Imobiliário",
    poster: "img/lotes.jpg",
    src: "videos/lotes.mp4",
  },
  {
    dur: "0:14",
    titulo: "Na dúvida, os dois: bebidas e água de coco",
    cat: "Bebidas",
    poster: "img/agua-de-coco.jpg",
    src: "videos/agua-de-coco.mp4",
  },
  {
    dur: "0:33",
    titulo: "Cuidar do sorriso é cuidar da qualidade de vida",
    cat: "Odontologia",
    poster: "img/sorriso.jpg",
    src: "videos/sorriso.mp4",
  },
  {
    dur: "0:12",
    titulo: "Gastronomia: o prato em close",
    cat: "Gastronomia",
    poster: "img/gastronomia.jpg",
    src: "videos/gastronomia.mp4",
  },
  {
    dur: "0:50",
    titulo: "O resultado aparece no espelho",
    cat: "Cirurgia plástica",
    poster: "img/resultado-espelho.jpg",
    src: "videos/resultado-espelho.mp4",
  },
  {
    dur: "0:36",
    titulo: "Um pouquinho dos bastidores no palco",
    cat: "Eventos",
    poster: "img/bastidores-palco.jpg",
    src: "videos/bastidores-palco.mp4",
  },
  {
    dur: "1:02",
    titulo: "Como é gravar uma cirurgia plástica",
    cat: "Bastidores",
    poster: "img/gravar-cirurgia.jpg",
    src: "videos/gravar-cirurgia.mp4",
  },
];

const DEPOIMENTOS = [
  {
    texto:
      "Fui acompanhada em cada etapa e sempre soube o que estava sendo feito.",
    nome: "Nome do cliente",
    info: "Profissional liberal",
  },
  {
    texto: "O conteúdo ficou com acabamento premium e com a nossa cara.",
    nome: "Nome do cliente",
    info: "Empresa",
  },
  {
    texto:
      "Eu não tinha tempo de postar. Hoje o perfil está sempre atualizado.",
    nome: "Nome do cliente",
    info: "Pequeno negócio",
  },
  {
    texto: "As fotos e os vídeos mostram quem eu sou de um jeito humano.",
    nome: "Nome do cliente",
    info: "Marca pessoal",
  },
];
/* =================================== */

const reduced = document.documentElement.classList.contains("calmo");
// O <html> recebe a classe "anim" no <head> quando o movimento está liberado (ver index.html).
const animOn = document.documentElement.classList.contains("anim");
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const waLink = (msg) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const tints = [8, 14, 20, 11, 17, 9, 15, 12];
const iconPlay =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>';

/* ---------- Botões de WhatsApp ---------- */
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.msg || CONFIG.mensagem);
  a.target = "_blank";
  a.rel = "noopener";
});

/* ---------- Foto de perfil ---------- */
if (PERFIL.src) {
  const perfil = document.getElementById("perfil");
  perfil.classList.remove("ph");
  perfil.innerHTML = `<img src="${esc(PERFIL.src)}" alt="${esc(PERFIL.alt)}" draggable="false">`;
}

/* ---------- Renderização dos carrosséis ---------- */
function renderFotos(track) {
  track.innerHTML = FOTOS.map((f, i) => {
    const art = f.src
      ? `<img src="${esc(f.src)}" alt="${esc(f.titulo)}" draggable="false">`
      : `<span class="tag">Foto ${pad(i + 1)} · ${esc(f.r.replace("/", ":"))}</span>`;
    return `<figure class="item">
      <div class="media ${f.src ? "" : "ph"}" style="aspect-ratio:${esc(f.r)};--t:${tints[i % tints.length]}%">${art}</div>
      <figcaption><b>${esc(f.titulo)}</b><span>${esc(f.cat)}</span></figcaption>
    </figure>`;
  }).join("");
}

function renderVideos(track) {
  track.innerHTML = VIDEOS.map((v, i) => {
    const art = v.poster
      ? `<img src="${esc(v.poster)}" alt="${esc(v.titulo)}" draggable="false">`
      : `<span class="tag">Vídeo ${pad(i + 1)} · 9:16</span>`;
    return `<figure class="item video">
      <div class="media ${v.poster ? "" : "ph"}" style="aspect-ratio:9/16;--t:${tints[(i + 3) % tints.length]}%" data-video="${esc(v.src)}">
        ${art}<span class="dur">${esc(v.dur)}</span>
        <button class="play" type="button" aria-label="Reproduzir: ${esc(v.titulo)}">${iconPlay}</button>
      </div>
      <figcaption><b>${esc(v.titulo)}</b><span>${esc(v.cat)}</span></figcaption>
    </figure>`;
  }).join("");
  track.addEventListener("click", (e) => {
    const btn = e.target.closest(".play");
    if (!btn) return;
    const media = btn.closest(".media");
    const src = media.dataset.video;
    if (!src) return; // sem arquivo: continua como espaço reservado
    document.querySelectorAll(".item.video video").forEach((v) => v.pause());
    media.classList.remove("ph");
    media.innerHTML = `<video src="${esc(src)}" controls autoplay playsinline></video>`;
  });
}

function renderDepoimentos(track) {
  track.innerHTML = DEPOIMENTOS.map(
    (d) => `<figure class="item quote">
      <span class="chip-ex" data-exemplo>Exemplo</span>
      <blockquote>${esc(d.texto)}</blockquote>
      <figcaption><b>${esc(d.nome)}</b><span>${esc(d.info)}</span></figcaption>
    </figure>`,
  ).join("");
}

const RENDER = {
  fotos: renderFotos,
  videos: renderVideos,
  depoimentos: renderDepoimentos,
};

/* ---------- Carrossel ---------- */
function setupCarousel(section) {
  const track = section.querySelector("[data-track]");
  const prev = section.querySelector("[data-prev]");
  const next = section.querySelector("[data-next]");
  const count = section.querySelector("[data-count]");
  const bar = section.querySelector("[data-bar]");
  RENDER[section.id](track);
  const items = [...track.querySelectorAll(".item")];
  let raf = 0;

  function update() {
    raf = 0;
    const max = track.scrollWidth - track.clientWidth;
    const p = max > 0 ? track.scrollLeft / max : 1;
    const vis = track.clientWidth / track.scrollWidth;
    bar.style.transform = `scaleX(${Math.min(1, vis + (1 - vis) * p)})`;
    let idx = items.findIndex(
      (el) => el.offsetLeft + el.offsetWidth * 0.5 > track.scrollLeft,
    );
    if (idx < 0 || p > 0.98) idx = items.length - 1;
    count.textContent = `${pad(idx + 1)} / ${pad(items.length)}`;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
    if (animOn) {
      // fotos e vídeos longe do centro ficam mais claros
      const cx = track.scrollLeft + track.clientWidth / 2,
        span = track.clientWidth * 0.65;
      items.forEach((el) => {
        if (el.classList.contains("quote")) return;
        const d = Math.min(
          1,
          Math.abs(el.offsetLeft + el.offsetWidth / 2 - cx) / span,
        );
        el.style.setProperty("--op", (1 - 0.4 * d).toFixed(2));
      });
    }
  }
  const queue = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  track.addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  const go = (dir) =>
    track.scrollBy({
      left: dir * track.clientWidth * 0.8,
      behavior: reduced ? "auto" : "smooth",
    });
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));

  // arrastar com o mouse
  let down = false,
    moved = false,
    sx = 0,
    sl = 0;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true;
    moved = false;
    sx = e.clientX;
    sl = track.scrollLeft;
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 4) {
      moved = true;
      track.classList.add("dragging");
    }
    if (moved) track.scrollLeft = sl - dx;
  });
  addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    track.classList.remove("dragging");
  });
  track.addEventListener(
    "click",
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true,
  );
  update();
}
document.querySelectorAll("[data-carousel]").forEach(setupCarousel);

/* ---------- Avisos de exemplo ---------- */
document.querySelectorAll("[data-exemplo]").forEach((el) => {
  el.hidden = !CONFIG.modoExemplo;
});

/* ---------- Botões que puxam levemente em direção ao cursor ---------- */
if (!reduced) {
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty(
        "--mx",
        ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px",
      );
      el.style.setProperty(
        "--my",
        ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px",
      );
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--mx", "0px");
      el.style.setProperty("--my", "0px");
    });
  });
}

/* ---------- Tema claro e escuro ---------- */
document.getElementById("theme").addEventListener("click", () => {
  const root = document.documentElement;
  const current =
    root.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.dataset.theme = current === "dark" ? "light" : "dark";
});

/* ---------- Formulário: monta a mensagem e abre o WhatsApp ---------- */
const form = document.getElementById("form");
const fields = document.getElementById("fields");
const ok = document.getElementById("ok");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = form.nome;
  const bad = nome.value.trim().length < 2;
  document.getElementById("err-nome").hidden = !bad;
  nome.setAttribute("aria-invalid", bad ? "true" : "false");
  if (bad) {
    nome.setAttribute("aria-describedby", "err-nome");
    return nome.focus();
  }
  nome.removeAttribute("aria-describedby");

  const negocio = form.negocio.value.trim();
  const msg = form.msg.value.trim();
  const texto = [
    `Olá, Fernanda! Meu nome é ${nome.value.trim()}.`,
    negocio ? `Eu trabalho com ${negocio}.` : "",
    `Tenho interesse em: ${form.servico.value}.`,
    msg,
  ]
    .filter(Boolean)
    .join("\n");

  const url = waLink(texto);
  document.getElementById("ok-link").href = url;
  fields.hidden = true;
  ok.hidden = false;
  window.open(url, "_blank", "noopener"); // se o navegador bloquear, o botão "Abrir WhatsApp" faz o mesmo
});

document.getElementById("ok-back").addEventListener("click", () => {
  ok.hidden = true;
  fields.hidden = false;
  form.nome.focus();
});

/* ============ ANIMAÇÕES ============
   Ligadas só quando o <html> tem a classe "anim": JS ativo e sem "reduzir movimento".
   A abertura (cortina) e a entrada do hero são feitas em CSS; o --t0 do CSS marca quando o hero começa. */
if (animOn) {
  const root = document.documentElement;
  const hasIO = "IntersectionObserver" in window;
  const T0 =
    (parseFloat(getComputedStyle(root).getPropertyValue("--t0")) || 0) * 1000;
  const aposAbertura = (fn) =>
    setTimeout(fn, Math.max(0, T0 - performance.now()));

  /* ---- Títulos palavra por palavra ---- */
  const palavras = (texto, ini = 0) => {
    const lista = texto.trim().split(/\s+/);
    return {
      n: lista.length,
      html: lista
        .map(
          (w, i) =>
            `<span class="w" aria-hidden="true"><span class="wi" style="--i:${ini + i}">${esc(w)}</span></span>`,
        )
        .join(" "),
    };
  };
  const h1 = document.getElementById("titulo");
  h1.setAttribute("aria-label", h1.textContent.trim());
  let n = 0;
  h1.querySelectorAll(".ln").forEach((ln) => {
    const r = palavras(ln.textContent, n);
    n += r.n;
    ln.innerHTML = r.html;
  });

  const splitEls = [
    ...document.querySelectorAll(".section h2, .contact h2, .who-note"),
  ];
  splitEls.forEach((el) => {
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = `<span class="sp">${palavras(el.textContent).html}</span>`;
    el.classList.add("split");
  });

  /* ---- Frases que trocam no selo do hero ---- */
  const rot = document.querySelector(".rot");
  const frases = [...rot.children];
  let atual = 0;
  setInterval(() => {
    const saindo = frases[atual];
    atual = (atual + 1) % frases.length;
    saindo.classList.remove("on");
    saindo.classList.add("off");
    frases[atual].classList.add("on");
    setTimeout(() => {
      // devolve a frase para baixo sem animar o retorno
      saindo.style.transition = "none";
      saindo.classList.remove("off");
      void saindo.offsetWidth;
      saindo.style.transition = "";
    }, 700);
  }, 2800);

  /* ---- Entrada ao rolar, com pequeno escalonamento entre itens que aparecem juntos ---- */
  const REVEAL = [
    ".eyebrow",
    ".section .lede",
    ".contact .lede",
    ".section .note",
    ".controls",
    ".who-grid article",
    ".portrait",
    ".facts",
    ".nums > div",
    ".item",
    ".row",
    ".tile",
    ".reach",
    ".form",
  ].join(",");
  const alvos = [...document.querySelectorAll(REVEAL)].filter(
    (el) => !el.closest(".hero"),
  );
  if (hasIO) {
    alvos.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        let k = 0;
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e) => {
            const el = e.target;
            if (el.classList.contains("reveal")) {
              el.style.transitionDelay = Math.min(k++, 6) * 90 + "ms";
              setTimeout(() => {
                el.style.transitionDelay = "";
              }, 1600);
            }
            el.classList.add("in");
            io.unobserve(el);
          });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    aposAbertura(() => [...alvos, ...splitEls].forEach((el) => io.observe(el)));
  } else {
    splitEls.forEach((el) => el.classList.add("in"));
  }

  /* ---- Números que contam até o valor final ---- */
  const fmt = (v) => v.toLocaleString("pt-BR");
  function contar(el) {
    const m = el.textContent.trim().match(/^([\d.]+)(.*)$/);
    if (!m) return;
    const alvo = parseInt(m[1].replace(/\./g, ""), 10),
      sufixo = m[2],
      t0 = performance.now(),
      dur = 1600;
    (function passo(agora) {
      const p = Math.min(1, (agora - t0) / dur);
      el.textContent =
        fmt(Math.round(alvo * (1 - Math.pow(1 - p, 4)))) + sufixo;
      if (p < 1) requestAnimationFrame(passo);
    })(t0);
  }
  if (hasIO) {
    const ioNum = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          ioNum.unobserve(e.target);
          aposAbertura(() => contar(e.target));
        }),
      { threshold: 0.6 },
    );
    document
      .querySelectorAll(".stats dd, .nums dd")
      .forEach((el) => ioNum.observe(el));
  }

  /* ---- Faixa que acelera e inverte conforme a rolagem ---- */
  const mqWrap = document.querySelector(".marquee");
  const mq = document.querySelector(".marquee-track");
  mq.style.animation = "none";
  let mx = 0,
    vel = -55,
    sentido = -1,
    tAnt = performance.now(),
    yAnt = scrollY,
    mqVisivel = true,
    mqPausa = false;
  mqWrap.addEventListener("pointerenter", () => {
    mqPausa = true;
  });
  mqWrap.addEventListener("pointerleave", () => {
    mqPausa = false;
  });
  if (hasIO)
    new IntersectionObserver(([e]) => {
      mqVisivel = e.isIntersecting;
    }).observe(mqWrap);
  (function faixa(agora) {
    const dt = Math.min(0.05, (agora - tAnt) / 1000) || 0.016;
    tAnt = agora;
    const dy = scrollY - yAnt;
    yAnt = scrollY;
    if (dy) sentido = dy > 0 ? -1 : 1;
    const alvo = mqPausa
      ? 0
      : sentido * (55 + Math.min(1400, Math.abs(dy) / dt) * 0.45);
    vel += (alvo - vel) * Math.min(1, dt * 5);
    if (mqVisivel) {
      const meio = mq.scrollWidth / 2;
      mx += vel * dt;
      if (mx <= -meio) mx += meio;
      if (mx > 0) mx -= meio;
      mq.style.transform = `translate3d(${mx.toFixed(2)}px,0,0)`;
    }
    requestAnimationFrame(faixa);
  })(performance.now());

  /* ---- Rolagem: barra de progresso, parallax e botão flutuante ---- */
  const barra = document.querySelector(".progress");
  const PAR = [
    [".collage", -0.05],
    [".collage .small", 0.09],
    [".badge", 0.13],
    [".portrait", -0.04],
    [".portrait .id", 0.08],
    [".tile.big .media", -0.04],
  ]
    .map(([sel, k]) => ({ el: document.querySelector(sel), k, ty: 0 }))
    .filter((o) => o.el)
    .concat(
      [...document.querySelectorAll("#videos .item")].map((el, i) => ({
        el,
        k: i % 2 ? 0.06 : -0.06,
        ty: 0,
        m: 16,
      })),
    );
  // Efeitos presos à rolagem: p = quanto o elemento já subiu na tela (0 a 1); e = entrada (0 a 1)
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = (t) => t * t * (3 - 2 * t);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const SC = [
    ...$$(".portrait .media").map((el) => ({
      el,
      f: (e, p, s) => {
        s.scale = 0.84 + 0.16 * e;
        s.rotate = ((1 - e) * -5).toFixed(2) + "deg";
      },
    })),
    ...$$(".rows .row").map((el, i) => ({
      el,
      f: (e, p, s) => {
        s.translate = `${((1 - e) * (i % 2 ? 22 : -22)).toFixed(1)}px 0`;
      },
    })),
    ...$$(".tile").map((el) => ({
      el,
      f: (e, p, s) => {
        s.scale = 0.9 + 0.1 * e;
      },
    })),
    ...$$(".who-grid > *").map((el, i) => ({
      el,
      f: (e, p, s) => {
        s.rotate = ((1 - e) * (i % 2 ? 2.5 : -2.5)).toFixed(2) + "deg";
      },
    })),
    ...$$(".form").map((el) => ({
      el,
      f: (e, p, s) => {
        s.scale = 0.93 + 0.07 * e;
      },
    })),
    ...$$(".section .head h2, .about-text h2, .services-head h2").map((el) => ({
      el,
      f: (e, p, s) => {
        s.translate = `${((1 - e) * -16).toFixed(1)}px 0`;
      },
    })),
  ];
  const hero = {
    txt: document.querySelector(".hero > div"),
    img: document.querySelector(".collage .main img"),
    col: document.querySelector(".collage"),
    aur: document.querySelector(".aurora"),
  };
  function scrub(vh) {
    const hp = clamp(scrollY / (vh * 0.95));
    if (hero.img) hero.img.style.scale = (1 + hp * 0.16).toFixed(3);
    if (hero.col) hero.col.style.rotate = (hp * -2.5).toFixed(2) + "deg";
    if (hero.txt) {
      hero.txt.style.opacity = (1 - hp * 0.75).toFixed(3);
      hero.txt.style.translate = `0 ${(hp * -50).toFixed(1)}px`;
    }
    if (hero.aur)
      hero.aur.style.translate = `0 ${(-scrollY * 0.1).toFixed(1)}px`;
    const rs = SC.map((o) => o.el.getBoundingClientRect());
    SC.forEach((o, i) => {
      const r = rs[i];
      if (r.bottom < -200 || r.top > vh + 200) return;
      const p = clamp((vh - r.top) / (vh + r.height));
      o.f(suave(clamp(p / 0.3)), p, o.el.style);
    });
  }

  let rafS = 0;
  function aoRolar() {
    rafS = 0;
    const max = root.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    const vh = innerHeight;
    scrub(vh);
    const leituras = PAR.map((o) => {
      // lê tudo primeiro, escreve depois
      const r = o.el.getBoundingClientRect();
      return r.bottom > -240 && r.top < vh + 240
        ? r.top - o.ty + r.height / 2 - vh / 2
        : null;
    });
    PAR.forEach((o, i) => {
      if (leituras[i] === null) return;
      o.ty = -leituras[i] * o.k;
      if (o.m) o.ty = clamp(o.ty, -o.m, o.m);
      o.el.style.translate = `0 ${o.ty.toFixed(1)}px`;
    });
  }
  const pedeScroll = () => {
    if (!rafS) rafS = requestAnimationFrame(aoRolar);
  };
  addEventListener("scroll", pedeScroll, { passive: true });
  addEventListener("resize", pedeScroll);
  aoRolar();

  const fab = document.querySelector(".fab");
  if (hasIO) {
    let passouHero = false,
      noContato = false;
    const sync = () => fab.classList.toggle("show", passouHero && !noContato);
    new IntersectionObserver(([e]) => {
      passouHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      sync();
    }).observe(document.querySelector(".hero .cta"));
    new IntersectionObserver(
      ([e]) => {
        noContato = e.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    ).observe(document.getElementById("contato"));
  } else {
    fab.classList.add("show");
  }

  /* ---- Inclinação seguindo o mouse (hero e retrato) ---- */
  document.querySelectorAll(".collage, .portrait").forEach((box) => {
    let raf = 0;
    box.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = box.getBoundingClientRect();
        box.style.setProperty(
          "--nx",
          (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3),
        );
        box.style.setProperty(
          "--ny",
          (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3),
        );
      });
    });
    box.addEventListener("pointerleave", () => {
      box.style.setProperty("--nx", 0);
      box.style.setProperty("--ny", 0);
    });
  });

  /* ---- Cards: a borda dourada segue o cursor ---- */
  document.querySelectorAll(".tile, .item.quote, .form").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--sx", e.clientX - r.left + "px");
      card.style.setProperty("--sy", e.clientY - r.top + "px");
    });
  });
}
