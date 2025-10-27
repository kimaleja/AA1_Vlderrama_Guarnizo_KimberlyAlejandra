// ===== Datos de ejemplo (puedes reemplazar por una API) =====
const MOVIES = [
  {
    id: "dune2",
    title: "Duna: Parte Dos",
    releaseDate: "2024-03-01",
    runtime: 166,
    genres: ["ciencia ficción", "aventura"],
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    synopsis: "Paul Atreides se une a los Fremen y emprende un camino de venganza...",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Javier Bardem"],
    review: "Una secuela monumental: visualmente hipnótica y con un world‑building que se siente vivo."
  },
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    releaseDate: "2023-07-21",
    runtime: 180,
    genres: ["drama", "historia"],
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    synopsis: "La vida de J. Robert Oppenheimer y su papel en el desarrollo de la bomba atómica...",
    cast: ["Cillian Murphy", "Emily Blunt", "Robert Downey Jr."],
    review: "Christopher Nolan en su forma más densa y precisa; un estudio de personaje fascinante."
  },
  {
    id: "spiderverse2",
    title: "Spider‑Man: A través del Spider‑Verso",
    releaseDate: "2023-06-02",
    runtime: 140,
    genres: ["animación", "acción"],
    poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    synopsis: "Miles Morales se aventura a través del multiverso...",
    cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"],
    review: "Exuberante, inventiva y con un corazón enorme; eleva el estándar de la animación."
  },
  {
    id: "barbie",
    title: "Barbie",
    releaseDate: "2023-07-21",
    runtime: 114,
    genres: ["comedia", "fantasía"],
    poster: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    synopsis: "Barbie emprende un viaje al mundo real...",
    cast: ["Margot Robbie", "Ryan Gosling", "America Ferrera"],
    review: "Brillante y autoconsciente; sátira pop con sensibilidad sincera."
  },
  {
    id: "thebatman",
    title: "The Batman",
    releaseDate: "2022-03-04",
    runtime: 176,
    genres: ["acción", "crimen"],
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    synopsis: "Batman investiga la corrupción en Gotham...",
    cast: ["Robert Pattinson", "Zoë Kravitz", "Paul Dano"],
    review: "Noir contemporáneo: atmosférico, meticuloso y con una Gotham tangible."
  },
  {
    id: "mario",
    title: "Super Mario Bros. La Película",
    releaseDate: "2023-04-05",
    runtime: 92,
    genres: ["animación", "aventura"],
    poster: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
    synopsis: "Mario y Luigi son transportados al Reino Champiñón...",
    cast: ["Chris Pratt", "Anya Taylor‑Joy", "Jack Black"],
    review: "Una carta de amor a los fans con ritmo vertiginoso y humor efectivo."
  },
  {
    id: "pastlives",
    title: "Vidas Pasadas",
    releaseDate: "2023-06-23",
    runtime: 106,
    genres: ["drama", "romance"],
    poster: "https://hips.hearstapps.com/hmg-prod/images/poster-vidas-pasadas-6540c5a06cbed.jpg?resize=980:*",
    synopsis: "Dos amigos de la infancia se reencuentran décadas después...",
    cast: ["Greta Lee", "Teo Yoo", "John Magaro"],
    review: "Delicada y devastadora; minimalismo emocional magistral."
  },
  {
    id: "godzilla",
    title: "Godzilla Minus One",
    releaseDate: "2023-12-01",
    runtime: 125,
    genres: ["acción", "ciencia ficción"],
    poster: "https://upload.wikimedia.org/wikipedia/en/e/e0/Godzilla_Minus_One_Poster.jpeg",
    synopsis: "En el Japón de posguerra, surge una nueva amenaza...",
    cast: ["Ryunosuke Kamiki", "Minami Hamabe"],
    review: "Espectáculo con alma: set‑pieces contundentes y drama humano creíble."
  },
  {
    id: "insideout2",
    title: "Intensamente 2",
    releaseDate: "2024-06-14",
    runtime: 96,
    genres: ["animación", "familia"],
    poster: "https://static.wikia.nocookie.net/doblaje/images/4/4b/Intensa_Mente_2_%282024%29_Nuevo_Poster.jpg/revision/latest/scale-to-width-down/1000?cb=20241029033211&path-prefix=es",
    synopsis: "Riley entra en la adolescencia con nuevas emociones...",
    cast: ["Amy Poehler", "Maya Hawke"],
    review: "Encantadora expansión de su mundo interior; humor y ternura a la par."
  },
  {
    id: "poorthings",
    title: "Pobres Criaturas",
    releaseDate: "2023-12-08",
    runtime: 141,
    genres: ["fantasía", "drama"],
    poster: "https://pics.filmaffinity.com/poor_things-235700969-large.jpg",
    synopsis: "Bella Baxter emprende un viaje de autodescubrimiento...",
    cast: ["Emma Stone", "Mark Ruffalo", "Willem Dafoe"],
    review: "Irreverente, sensual y visualmente exuberante; Yorgos en clave barroca."
  },
  {
    id: "boyandheron",
    title: "El Niño y la Garza",
    releaseDate: "2023-12-08",
    runtime: 124,
    genres: ["animación", "fantasía"],
    poster: "https://www.funeralnatural.net/sites/default/files/2024-11/elchicoylagazar_cartel.jpg",
    synopsis: "Un niño se adentra en un reino misterioso...",
    cast: ["Soma Santoki", "Masaki Suda"],
    review: "Miyazaki firma un poema onírico sobre el duelo y la imaginación."
  },
  {
    id: "mission7",
    title: "Misión: Imposible – Sentencia Mortal (Parte 1)",
    releaseDate: "2023-07-12",
    runtime: 163,
    genres: ["acción", "aventura"],
    poster: "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
    synopsis: "Ethan Hunt y su equipo persiguen un arma aterradora...",
    cast: ["Tom Cruise", "Hayley Atwell"],
    review: "Set pieces de infarto y artesanía de primer nivel; puro cine de acción."
  },
  {
    id: "dungeons",
    title: "Calabozos y Dragones: Honor entre Ladrones",
    releaseDate: "2023-03-31",
    runtime: 134,
    genres: ["aventura", "fantasía"],
    poster: "https://image.tmdb.org/t/p/w500/A7AoNT06aRAc4SV89Dwxj3EYAgC.jpg",
    synopsis: "Un ladrón encantador y una banda de aventureros...",
    cast: ["Chris Pine", "Michelle Rodriguez"],
    review: "Divertidísima, ligera y sorprendentemente ingeniosa; gran química de elenco."
  }
];

// ===== Utilidades =====
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const byDateDesc = (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate);
const fmtMinutes = (m) => (m ? `${Math.floor(m / 60)}h ${m % 60}m` : "—");
const getYears = (list) => Array.from(new Set(list.map((m) => new Date(m.releaseDate).getFullYear()))).sort((a,b)=>b-a);
const getGenres = (list) => Array.from(new Set(list.flatMap((m) => m.genres))).sort();
const storage = {
  get favs() { return JSON.parse(localStorage.getItem("cineclub:favs") || "[]"); },
  set favs(ids) { localStorage.setItem("cineclub:favs", JSON.stringify(ids)); }
};
function isFav(id) { return storage.favs.includes(id); }
function toggleFav(id) {
  const favs = storage.favs;
  const idx = favs.indexOf(id);
  if (idx >= 0) { favs.splice(idx, 1); } else { favs.push(id); }
  storage.favs = favs;
}

// ===== Render: Home/Listado =====
function viewHome() {
  const years = getYears(MOVIES);
  const genres = getGenres(MOVIES);
  const ui = `
    <section class="mb-4" aria-label="Controles de filtrado y búsqueda">
      <div class="card shadow-sm">
        <div class="card-body">
          <form id="filters" class="row g-2 align-items-end">
            <div class="col-12 col-sm-6 col-md-4">
              <label class="form-label" for="q">Buscar</label>
              <input id="q" name="q" type="search" class="form-control" placeholder="Título, actor…" />
            </div>
            <div class="col-6 col-sm-3 col-md-2">
              <label class="form-label" for="year">Año</label>
              <select id="year" name="year" class="form-select">
                <option value="">Todos</option>
                ${years.map(y=>`<option value="${y}">${y}</option>`).join("")}
              </select>
            </div>
            <div class="col-6 col-sm-3 col-md-2">
              <label class="form-label" for="genre">Género</label>
              <select id="genre" name="genre" class="form-select">
                <option value="">Todos</option>
                ${genres.map(g=>`<option value="${g}">${g}</option>`).join("")}
              </select>
            </div>
            <div class="col-6 col-sm-3 col-md-2">
              <label class="form-label" for="sort">Orden</label>
              <select id="sort" name="sort" class="form-select">
                <option value="date_desc">Más recientes</option>
                <option value="date_asc">Más antiguas</option>
                <option value="title_asc">Título (A‑Z)</option>
              </select>
            </div>
            <div class="col-6 col-sm-3 col-md-2 d-grid">
              <button type="reset" class="btn btn-outline-secondary">Limpiar</button>
            </div>
          </form>
        </div>
      </div>
    </section>

    <section aria-label="Listado de películas">
      <h1 class="h4 mb-3">Últimas películas</h1>
      <div id="grid" class="row g-3"></div>
      <p id="empty" class="text-center mt-4 empty-state d-none">No hay resultados. Ajusta los filtros o la búsqueda.</p>
    </section>
  `;

  const app = document.getElementById("app");
  app.innerHTML = ui;

  const grid = document.getElementById("grid");
  const tplCard = document.getElementById("tpl-card");
  const tplGenre = document.getElementById("tpl-genre");

  function apply() {
    const q = (document.getElementById("q").value || "").trim().toLowerCase();
    const year = document.getElementById("year").value;
    const genre = document.getElementById("genre").value;
    const sort = document.getElementById("sort").value;

    let list = [...MOVIES];

    if (q) {
      list = list.filter(m =>
        m.title.toLowerCase().includes(q) ||
        m.cast.some(c => c.toLowerCase().includes(q)) ||
        m.genres.some(g => g.toLowerCase().includes(q))
      );
    }
    if (year) {
      list = list.filter(m => new Date(m.releaseDate).getFullYear().toString() === year);
    }
    if (genre) {
      list = list.filter(m => m.genres.includes(genre));
    }
    if (sort === "date_desc") list.sort(byDateDesc);
    if (sort === "date_asc") list.sort((a,b)=> new Date(a.releaseDate) - new Date(b.releaseDate));
    if (sort === "title_asc") list.sort((a,b)=> a.title.localeCompare(b.title));

    render(list);
  }

  function render(list) {
    grid.innerHTML = "";
    if (!list.length) {
      document.getElementById("empty").classList.remove("d-none");
      return;
    }
    document.getElementById("empty").classList.add("d-none");

    list.forEach(m => {
      const node = tplCard.content.cloneNode(true);
      const img = node.querySelector("img");
      const title = node.querySelector(".card-title");
      const yearEl = node.querySelector(".year");
      const runtimeEl = node.querySelector(".runtime");
      const text = node.querySelector(".card-text");
      const genres = node.querySelector(".genres");
      const btnDetail = node.querySelector(".ver-detalle");
      const btnFav = node.querySelector(".toggle-fav");

      img.src = m.poster;
      img.alt = `Póster de ${m.title}`;
      title.textContent = m.title;
      yearEl.textContent = new Date(m.releaseDate).getFullYear();
      runtimeEl.textContent = fmtMinutes(m.runtime);
      text.textContent = m.synopsis;

      m.genres.forEach(g => {
        const chip = tplGenre.content.cloneNode(true);
        chip.querySelector(".badge").textContent = g;
        genres.appendChild(chip);
      });

      if (isFav(m.id)) {
        btnFav.classList.add("fav");
        btnFav.innerHTML = '<i class="fa-solid fa-heart"></i>';
        btnFav.setAttribute("aria-label", "Quitar de favoritas");
      }

      btnFav.addEventListener("click", () => {
        toggleFav(m.id);
        apply();
      });

      btnDetail.addEventListener("click", () => navigate(`#detalle/${m.id}`));

      grid.appendChild(node);
    });
  }

  document.getElementById("filters").addEventListener("input", apply);
  document.getElementById("filters").addEventListener("reset", () => setTimeout(apply, 0));
  apply();
}

// ===== Render: Detalle =====
function viewDetail(id) {
  const m = MOVIES.find(x => x.id === id);
  const app = document.getElementById("app");
  if (!m) { app.innerHTML = `<p class="text-center mt-5">Película no encontrada.</p>`; return; }

  const year = new Date(m.releaseDate).getFullYear();
  const fav = isFav(m.id);
  app.innerHTML = `
    <nav aria-label="migas de pan" class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="#home">Inicio</a></li>
        <li class="breadcrumb-item active" aria-current="page">${m.title}</li>
      </ol>
    </nav>

    <section class="row g-4 align-items-start">
      <div class="col-12 col-sm-5 col-md-4">
        <img src="${m.poster}" alt="Póster de ${m.title}" class="img-fluid rounded shadow-sm poster" />
      </div>
      <div class="col-12 col-sm-7 col-md-8">
        <header class="mb-2">
          <h1 class="h3 mb-1">${m.title}</h1>
          <p class="text-muted mb-0">${year} · ${fmtMinutes(m.runtime)}</p>
        </header>

        <div class="mb-3">
          ${m.genres.map(g=>`<span class="badge bg-secondary me-1 badge-genre">${g}</span>`).join("")}
        </div>

        <p class="lead">${m.synopsis}</p>

        <section class="mb-3" aria-label="Reseña">
          <h2 class="h5">Reseña</h2>
          <p>${m.review}</p>
        </section>

        <section class="mb-4" aria-label="Reparto principal">
          <h2 class="h5">Actores</h2>
          <ul class="list-inline mb-0">
            ${m.cast.map(c=>`<li class="list-inline-item me-3"><i class="fa-regular fa-user"></i> ${c}</li>`).join("")}
          </ul>
        </section>

        <div class="d-flex gap-2">
          <button id="btnFav" type="button" class="btn ${fav ? 'btn-danger' : 'btn-outline-danger'}">
            <i class="${fav ? 'fa-solid' : 'fa-regular'} fa-heart me-1"></i> ${fav ? 'Quitar de favoritas' : 'Agregar a favoritas'}
          </button>
          <a class="btn btn-secondary" href="#home"><i class="fa-solid fa-arrow-left me-1"></i> Volver</a>
        </div>
      </div>
    </section>
  `;

  document.getElementById("btnFav").addEventListener("click", () => {
    toggleFav(m.id);
    viewDetail(m.id);
  });
}

// ===== Render: Favoritas =====
function viewFavs() {
  const favIds = storage.favs;
  const favMovies = MOVIES.filter(m => favIds.includes(m.id)).sort(byDateDesc);
  const app = document.getElementById("app");
  app.innerHTML = `
    <section class="d-flex justify-content-between align-items-center mb-3">
      <h1 class="h4 mb-0">Tus favoritas</h1>
      ${favMovies.length ? '<button id="clearFavs" class="btn btn-outline-danger btn-sm" type="button"><i class="fa-solid fa-trash-can me-1"></i> Limpiar</button>' : ''}
    </section>
    <div id="favGrid" class="row g-3"></div>
    <p class="${favMovies.length ? 'd-none' : ''} text-center empty-state">Aún no tienes películas en favoritas. Ve al <a href="#home">inicio</a> y agrega algunas <i class="fa-regular fa-heart"></i>.</p>
  `;

  if (favMovies.length) {
    const grid = document.getElementById("favGrid");
    const tplCard = document.getElementById("tpl-card");
    const tplGenre = document.getElementById("tpl-genre");

    favMovies.forEach(m => {
      const node = tplCard.content.cloneNode(true);
      node.querySelector("img").src = m.poster;
      node.querySelector("img").alt = `Póster de ${m.title}`;
      node.querySelector(".card-title").textContent = m.title;
      node.querySelector(".year").textContent = new Date(m.releaseDate).getFullYear();
      node.querySelector(".runtime").textContent = fmtMinutes(m.runtime);
      node.querySelector(".card-text").textContent = m.synopsis;
      const genres = node.querySelector(".genres");
      m.genres.forEach(g => {
        const chip = tplGenre.content.cloneNode(true);
        chip.querySelector(".badge").textContent = g;
        genres.appendChild(chip);
      });

      const btnDetail = node.querySelector(".ver-detalle");
      btnDetail.addEventListener("click", () => navigate(`#detalle/${m.id}`));

      const btnFav = node.querySelector(".toggle-fav");
      btnFav.classList.add("fav");
      btnFav.innerHTML = '<i class="fa-solid fa-heart"></i>';
      btnFav.addEventListener("click", () => { toggleFav(m.id); viewFavs(); });

      grid.appendChild(node);
    });

    const clearBtn = document.getElementById("clearFavs");
    if (clearBtn) clearBtn.addEventListener("click", () => { storage.favs = []; viewFavs(); });
  }
}

// ===== Render: Acerca =====
function viewAbout() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <section class="card shadow-sm">
      <div class="card-body">
        <h1 class="h4">Acerca de CineClub</h1>
        <p>Mini‑sitio de reseñas construido con <strong>Bootstrap 5</strong> y <strong>JavaScript</strong>, maquetado con buenas prácticas (estructura semántica, atributos accesibles, sistema de grillas) y <em>responsive</em> a 3 resoluciones: móviles &lt;576px (<code>.col-</code>), tablet ≥576px (<code>.col-sm-</code>) y desktop ≥768px (<code>.col-md-</code>).</p>
        <ul>
          <li>Listado de últimas películas (orden por fecha).</li>
          <li>Buscar por título/actor/género, filtrar por año y género.</li>
          <li>Detalle con sinopsis, reseña y elenco.</li>
          <li>Favoritas persistentes en <code>localStorage</code>.</li>
        </ul>
        <p class="mb-0 small text-muted">Proyecto modular: <code>index.html</code>, <code>styles.css</code> y <code>app.js</code>.</p>
      </div>
    </section>
  `;
}

// ===== Router sencillo por hash =====
function navigate(hash) {
  if (location.hash !== hash) location.hash = hash;
  else router(); // forza render si es igual
}

function setActiveNav() {
  $$(".navbar .nav-link").forEach(a => a.classList.remove("active"));
  const h = location.hash || "#home";
  const link = document.querySelector(`.navbar .nav-link[href='${h.startsWith('#detalle') ? '#home' : h}']`);
  if (link) link.classList.add("active");
}

function router() {
  setActiveNav();
  const hash = location.hash || "#home";
  if (hash.startsWith("#detalle/")) {
    const id = hash.split("/")[1];
    viewDetail(id);
    return;
  }
  switch (hash) {
    case "#home":
      viewHome();
      break;
    case "#favoritas":
      viewFavs();
      break;
    case "#acerca":
      viewAbout();
      break;
    default:
      viewHome();
  }
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);
