/* ═══════════════════════════════════════════════
   StreamVault — script.js
   ═══════════════════════════════════════════════ */

/* ── DATA ── */
const VIDEOS = [
  {
    id: 1,
    title: "Building a Full-Stack App with React & Node.js in 2024",
    channel: "CodeCraft Studio",
    channelInitials: "CC",
    channelColor: "#7c5cfc",
    subscribers: "284K subscribers",
    views: "1.2M",
    viewsNum: 1200000,
    date: "2 weeks ago",
    dateTs: Date.now() - 14 * 86400000,
    duration: "48:32",
    category: "technology",
    emoji: "⚡",
    description: "In this comprehensive tutorial, we build a production-ready full-stack application from scratch using React on the frontend and Node.js with Express on the backend. We cover authentication, database design, REST APIs, and deploy to the cloud. Perfect for intermediate developers looking to level up.",
    tags: ["React", "Node.js", "Full Stack", "JavaScript", "Tutorial"],
    likes: "42K",
    thumbnail: "https://picsum.photos/seed/tech1/480/270"
  },
  {
    id: 2,
    title: "Lofi Hip Hop Radio — Beats to Study and Relax To",
    channel: "ChillWave Music",
    channelInitials: "CW",
    channelColor: "#ec4899",
    subscribers: "1.8M subscribers",
    views: "9.4M",
    viewsNum: 9400000,
    date: "3 days ago",
    dateTs: Date.now() - 3 * 86400000,
    duration: "3:00:00",
    category: "music",
    emoji: "🎵",
    description: "Your go-to lofi hip hop stream for studying, working, and relaxing. Curated beats with calming lo-fi aesthetics. No distractions, just pure focus music. Updated weekly with fresh tracks from independent artists around the world.",
    tags: ["Lofi", "Study Music", "Hip Hop", "Chill", "Focus"],
    likes: "320K",
    thumbnail: "https://picsum.photos/seed/music1/480/270"
  },
  {
    id: 3,
    title: "Elden Ring DLC — Complete Walkthrough (All Bosses)",
    channel: "GamerPro",
    channelInitials: "GP",
    channelColor: "#22c55e",
    subscribers: "612K subscribers",
    views: "3.7M",
    viewsNum: 3700000,
    date: "5 days ago",
    dateTs: Date.now() - 5 * 86400000,
    duration: "2:14:18",
    category: "gaming",
    emoji: "🎮",
    description: "Complete no-hit walkthrough of the Shadow of the Erdtree DLC. Every boss, every secret area, and all side quests covered in meticulous detail. Build recommendations and strategies included for each major encounter.",
    tags: ["Elden Ring", "DLC", "Walkthrough", "Boss Guide", "FromSoftware"],
    likes: "89K",
    thumbnail: "https://picsum.photos/seed/game1/480/270"
  },
  {
    id: 4,
    title: "The James Webb Telescope Just Changed Everything We Know About the Universe",
    channel: "Cosmos Explained",
    channelInitials: "CE",
    channelColor: "#f59e0b",
    subscribers: "930K subscribers",
    views: "5.1M",
    viewsNum: 5100000,
    date: "1 month ago",
    dateTs: Date.now() - 30 * 86400000,
    duration: "22:47",
    category: "science",
    emoji: "🔭",
    description: "The James Webb Space Telescope continues to send back data that challenges our fundamental understanding of cosmic history. From early galaxy formation to potential biosignatures on exoplanets, we break down the latest discoveries and what they mean for humanity's place in the universe.",
    tags: ["JWST", "Space", "Astronomy", "Universe", "Science"],
    likes: "198K",
    thumbnail: "https://picsum.photos/seed/science1/480/270"
  },
  {
    id: 5,
    title: "Machine Learning in 2024 — From Zero to Production",
    channel: "AI Academy",
    channelInitials: "AA",
    channelColor: "#a78bfa",
    subscribers: "445K subscribers",
    views: "2.3M",
    viewsNum: 2300000,
    date: "3 weeks ago",
    dateTs: Date.now() - 21 * 86400000,
    duration: "1:35:20",
    category: "education",
    emoji: "🧠",
    description: "A complete roadmap for learning machine learning in 2024. Covers fundamentals of linear algebra and statistics, Python libraries, model training, evaluation metrics, and deploying ML models to production with FastAPI and Docker. No prior experience required.",
    tags: ["Machine Learning", "AI", "Python", "Tutorial", "Data Science"],
    likes: "67K",
    thumbnail: "https://picsum.photos/seed/edu1/480/270"
  },
  {
    id: 6,
    title: "Making Sourdough Bread That Actually Works — Beginner to Expert",
    channel: "Kitchen Science",
    channelInitials: "KS",
    channelColor: "#f97316",
    subscribers: "218K subscribers",
    views: "4.0M",
    viewsNum: 4000000,
    date: "4 months ago",
    dateTs: Date.now() - 120 * 86400000,
    duration: "38:55",
    category: "education",
    emoji: "🍞",
    description: "We demystify sourdough bread-making using food science. Why does gluten development matter? How do wild yeasts actually work? This video covers starter maintenance, hydration ratios, fermentation timing, scoring, and baking in a Dutch oven. Science-backed, practical, and genuinely delicious.",
    tags: ["Sourdough", "Baking", "Food Science", "Bread", "Cooking"],
    likes: "112K",
    thumbnail: "https://picsum.photos/seed/food1/480/270"
  },
  {
    id: 7,
    title: "Cyberpunk 2077 2.0 — Is It Finally the Game It Should Have Been?",
    channel: "GamerPro",
    channelInitials: "GP",
    channelColor: "#22c55e",
    subscribers: "612K subscribers",
    views: "6.8M",
    viewsNum: 6800000,
    date: "6 months ago",
    dateTs: Date.now() - 180 * 86400000,
    duration: "55:10",
    category: "gaming",
    emoji: "🌃",
    description: "After the disastrous launch in 2020, Cyberpunk 2077 version 2.0 and the Phantom Liberty DLC transform it into something remarkable. We review every major change — the police system, skill trees, vehicle combat, and narrative additions — and give our final verdict.",
    tags: ["Cyberpunk", "Review", "PC Gaming", "RPG", "CDPR"],
    likes: "243K",
    thumbnail: "https://picsum.photos/seed/game2/480/270"
  },
  {
    id: 8,
    title: "Dark Matter & Dark Energy — The Universe's Biggest Mysteries",
    channel: "Cosmos Explained",
    channelInitials: "CE",
    channelColor: "#f59e0b",
    subscribers: "930K subscribers",
    views: "7.2M",
    viewsNum: 7200000,
    date: "2 months ago",
    dateTs: Date.now() - 60 * 86400000,
    duration: "31:04",
    category: "science",
    emoji: "🌌",
    description: "95% of the universe is made of stuff we can't see or directly detect. We explore the evidence for dark matter and dark energy, the leading theories, and the experiments that might finally crack these cosmic riddles — from underground detectors to next-generation space telescopes.",
    tags: ["Dark Matter", "Cosmology", "Physics", "Space", "Science"],
    likes: "280K",
    thumbnail: "https://picsum.photos/seed/science2/480/270"
  },
  {
    id: 9,
    title: "Live Jazz Session — Piano Trio at Blue Note NYC",
    channel: "JazzLive",
    channelInitials: "JL",
    channelColor: "#06b6d4",
    subscribers: "95K subscribers",
    views: "890K",
    viewsNum: 890000,
    date: "1 week ago",
    dateTs: Date.now() - 7 * 86400000,
    duration: "1:22:40",
    category: "music",
    emoji: "🎹",
    description: "An intimate live recording from the legendary Blue Note in New York City. The Marcus Reed Piano Trio performs original compositions and jazz standards from a sold-out evening. Recorded in high-quality audio capturing the warm acoustics of the venue.",
    tags: ["Jazz", "Live Music", "Piano", "NYC", "Blue Note"],
    likes: "32K",
    thumbnail: "https://picsum.photos/seed/music2/480/270"
  },
  {
    id: 10,
    title: "CSS Grid Masterclass — Build Any Layout",
    channel: "CodeCraft Studio",
    channelInitials: "CC",
    channelColor: "#7c5cfc",
    subscribers: "284K subscribers",
    views: "1.6M",
    viewsNum: 1600000,
    date: "5 months ago",
    dateTs: Date.now() - 150 * 86400000,
    duration: "1:10:45",
    category: "technology",
    emoji: "🎨",
    description: "CSS Grid is the most powerful layout tool in CSS. In this masterclass, you'll learn every aspect of grid: track sizing, placement algorithms, named areas, subgrid, and advanced patterns. By the end you'll be able to build any layout you can imagine without frameworks.",
    tags: ["CSS", "Web Design", "Frontend", "HTML", "Layout"],
    likes: "55K",
    thumbnail: "https://picsum.photos/seed/tech2/480/270"
  },
  {
    id: 11,
    title: "The Philosophy of Time — Does the Present Actually Exist?",
    channel: "Mind Matters",
    channelInitials: "MM",
    channelColor: "#e11d48",
    subscribers: "340K subscribers",
    views: "3.3M",
    viewsNum: 3300000,
    date: "7 weeks ago",
    dateTs: Date.now() - 49 * 86400000,
    duration: "26:18",
    category: "education",
    emoji: "⏳",
    description: "Is the 'now' real or an illusion? We explore the philosophy of time from Aristotle to Einstein, the block universe theory, presentism vs eternalism, and what modern physics actually tells us about the nature of time and human consciousness.",
    tags: ["Philosophy", "Time", "Physics", "Consciousness", "Metaphysics"],
    likes: "101K",
    thumbnail: "https://picsum.photos/seed/philo1/480/270"
  },
  {
    id: 12,
    title: "CRISPR in 2024 — Gene Editing is Closer Than You Think",
    channel: "AI Academy",
    channelInitials: "AA",
    channelColor: "#a78bfa",
    subscribers: "445K subscribers",
    views: "2.8M",
    viewsNum: 2800000,
    date: "10 days ago",
    dateTs: Date.now() - 10 * 86400000,
    duration: "19:52",
    category: "science",
    emoji: "🧬",
    description: "The first CRISPR-based medicine was FDA-approved. What comes next? We look at the current pipeline of gene therapies, the ethical debates around germline editing, and why CRISPR could be the most transformative technology of the 21st century.",
    tags: ["CRISPR", "Gene Editing", "Biotech", "Medicine", "Science"],
    likes: "74K",
    thumbnail: "https://picsum.photos/seed/science3/480/270"
  }
];

/* ── STATE ── */
const state = {
  filter: "all",
  sort: "newest",
  query: "",
  currentVideo: null,
  watchLater: new Set(),
  likedVideos: new Set(),
  subscribed: new Set(),
  theme: localStorage.getItem("sv-theme") || "dark"
};

/* ── ELEMENTS ── */
const $ = id => document.getElementById(id);
const $searchInput   = $("searchInput");
const $searchBtn     = $("searchBtn");
const $suggestions   = $("searchSuggestions");
const $videoGrid     = $("videoGrid");
const $emptyState    = $("emptyState");
const $homeView      = $("homeView");
const $detailView    = $("detailView");
const $backBtn       = $("backBtn");
const $themeToggle   = $("themeToggle");
const $sidebar       = $("sidebar");
const $sidebarToggle = $("sidebarToggle");
const $sortSelect    = $("sortSelect");
const $filterChips   = $("filterChips");
const $sectionTitle  = $("sectionTitle");
const $toast         = $("toast");

/* ── INIT ── */
document.documentElement.setAttribute("data-theme", state.theme);
renderGrid();
setupEvents();

/* ── RENDER GRID ── */
function renderGrid() {
  let videos = [...VIDEOS];

  // Filter by category / special
  if (state.filter !== "all") {
    if (state.filter === "trending") {
      videos = videos.sort((a,b) => b.viewsNum - a.viewsNum).slice(0, 6);
    } else if (state.filter === "watchlater") {
      videos = videos.filter(v => state.watchLater.has(v.id));
    } else {
      videos = videos.filter(v => v.category === state.filter);
    }
  }

  // Search
  if (state.query) {
    const q = state.query.toLowerCase();
    videos = videos.filter(v =>
      v.title.toLowerCase().includes(q) ||
      v.channel.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      v.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  // Sort
  if (state.sort === "newest") {
    videos.sort((a,b) => b.dateTs - a.dateTs);
  } else if (state.sort === "views") {
    videos.sort((a,b) => b.viewsNum - a.viewsNum);
  } else if (state.sort === "az") {
    videos.sort((a,b) => a.title.localeCompare(b.title));
  }

  // Update title
  const titles = {
    all: "All Videos", trending: "Trending Now", technology: "Technology",
    music: "Music", gaming: "Gaming", science: "Science",
    education: "Education", watchlater: "Watch Later"
  };
  $sectionTitle.textContent = state.query
    ? `Results for "${state.query}"`
    : (titles[state.filter] || "All Videos");

  // Render
  if (videos.length === 0) {
    $videoGrid.innerHTML = "";
    $emptyState.hidden = false;
  } else {
    $emptyState.hidden = true;
    $videoGrid.innerHTML = videos.map(cardHTML).join("");

    // Click events
    $videoGrid.querySelectorAll(".video-card").forEach(card => {
      card.addEventListener("click", () => openVideo(+card.dataset.id));
    });
  }
}

/* ── CARD HTML ── */
function cardHTML(v) {
  const thumbContent = `<img src="${v.thumbnail}" alt="${v.title}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=thumb-placeholder>${v.emoji}</div>'"/>`;
  return `
  <article class="video-card" data-id="${v.id}" tabindex="0" role="button" aria-label="Watch ${v.title}">
    <div class="thumb-wrap">
      ${thumbContent}
      <span class="duration-badge">${v.duration}</span>
      <div class="play-overlay">
        <div class="play-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
        </div>
      </div>
    </div>
    <div class="card-body">
      <div class="card-top">
        <div class="card-ch-avatar" style="background:${v.channelColor}">${v.channelInitials}</div>
        <h3 class="card-title">${v.title}</h3>
      </div>
      <p class="card-channel">${v.channel}</p>
      <div class="card-stats">
        <span>${v.views} views</span>
        <span>·</span>
        <span>${v.date}</span>
      </div>
      <span class="card-cat cat-${v.category}">${v.category}</span>
    </div>
  </article>`;
}

/* ── OPEN VIDEO ── */
function openVideo(id) {
  const v = VIDEOS.find(x => x.id === id);
  if (!v) return;
  state.currentVideo = v;

  // Populate detail view
  $("playerThumb").style.backgroundImage = `url(${v.thumbnail})`;
  $("playerThumb").style.backgroundSize = "cover";
  $("playerThumb").style.backgroundPosition = "center";
  $("detailTitle").textContent     = v.title;
  $("detailViews").textContent     = `${v.views} views`;
  $("detailDate").textContent      = v.date;
  $("detailDuration").textContent  = v.duration;
  $("detailDesc").textContent      = v.description;
  $("channelName").textContent     = v.channel;
  $("channelSubs").textContent     = v.subscribers;
  $("channelAvatar").textContent   = v.channelInitials;
  $("channelAvatar").style.background = v.channelColor;
  $("likeCount").textContent       = v.likes;

  // Tags
  $("tagsRow").innerHTML = v.tags.map(t =>
    `<span class="tag-pill">#${t}</span>`
  ).join("");

  // Like state
  const likeBtn = $("likeBtn");
  likeBtn.classList.toggle("active", state.likedVideos.has(id));

  // Subscribe state
  const subBtn = $("subscribeBtn");
  subBtn.classList.toggle("subscribed", state.subscribed.has(v.channel));
  subBtn.textContent = state.subscribed.has(v.channel) ? "Subscribed ✓" : "Subscribe";

  // Related
  const related = VIDEOS.filter(x => x.id !== id)
    .sort((a,b) => (a.category === v.category ? -1 : 1))
    .slice(0, 6);
  $("relatedVideos").innerHTML = related.map(r => `
    <div class="related-card" data-id="${r.id}" tabindex="0" role="button">
      <div class="related-thumb">
        <img src="${r.thumbnail}" alt="${r.title}" loading="lazy" onerror="this.parentElement.textContent='${r.emoji}'"/>
      </div>
      <div class="related-info">
        <p class="related-title-text">${r.title}</p>
        <p class="related-meta">${r.channel}<br>${r.views} views · ${r.date}</p>
      </div>
    </div>`).join("");

  $("relatedVideos").querySelectorAll(".related-card").forEach(c => {
    c.addEventListener("click", () => openVideo(+c.dataset.id));
  });

  // Play / overlay
  $("playerOverlay").classList.remove("show");
  $("playBtn").style.display = "flex";

  // Switch views
  $homeView.hidden = true;
  $detailView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ── EVENTS ── */
function setupEvents() {

  // Back button
  $backBtn.addEventListener("click", () => {
    $detailView.hidden = true;
    $homeView.hidden = false;
  });

  // Home logo
  $("homeLink").addEventListener("click", e => {
    e.preventDefault();
    state.query = "";
    $searchInput.value = "";
    setFilter("all");
    $detailView.hidden = true;
    $homeView.hidden = false;
  });

  // Search
  $searchInput.addEventListener("input", () => {
    state.query = $searchInput.value.trim();
    showSuggestions(state.query);
    if ($homeView.hidden) {
      $detailView.hidden = true;
      $homeView.hidden = false;
    }
    renderGrid();
  });
  $searchInput.addEventListener("focus", () => showSuggestions($searchInput.value));
  $searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") { closeSuggestions(); renderGrid(); }
    if (e.key === "Escape") closeSuggestions();
  });
  $searchBtn.addEventListener("click", () => { state.query = $searchInput.value.trim(); closeSuggestions(); renderGrid(); });
  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrap")) closeSuggestions();
  });

  // Sort
  $sortSelect.addEventListener("change", () => {
    state.sort = $sortSelect.value;
    renderGrid();
  });

  // Filter chips
  $filterChips.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    $filterChips.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    setFilter(chip.dataset.cat);
  });

  // Sidebar nav
  document.querySelectorAll(".nav-item[data-filter]").forEach(item => {
    item.addEventListener("click", e => {
      e.preventDefault();
      document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      const f = item.dataset.filter;
      // Sync chip
      document.querySelectorAll(".chip").forEach(c => {
        c.classList.toggle("active", c.dataset.cat === f || (f === "trending" && c.dataset.cat === "all"));
      });
      if ($detailView && !$detailView.hidden) {
        $detailView.hidden = true;
        $homeView.hidden = false;
      }
      setFilter(f);
      // Close sidebar on mobile
      if (window.innerWidth < 768) $sidebar.classList.remove("open");
    });
  });

  // Sidebar toggle
  $sidebarToggle.addEventListener("click", () => {
    if (window.innerWidth < 768) {
      $sidebar.classList.toggle("open");
    } else {
      $sidebar.classList.toggle("collapsed");
    }
  });

  // Theme toggle
  $themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("sv-theme", state.theme);
  });

  // Play button
  $("playBtn").addEventListener("click", () => {
    $("playBtn").style.display = "none";
    $("playerOverlay").classList.add("show");
    showToast("▶ Now playing — " + (state.currentVideo?.title.slice(0, 40) + "…" || ""));
  });

  // Like button
  $("likeBtn").addEventListener("click", () => {
    if (!state.currentVideo) return;
    const id = state.currentVideo.id;
    if (state.likedVideos.has(id)) {
      state.likedVideos.delete(id);
      $("likeBtn").classList.remove("active");
      showToast("Removed from liked videos");
    } else {
      state.likedVideos.add(id);
      $("likeBtn").classList.add("active");
      showToast("❤ Added to liked videos");
    }
  });

  // Save button
  $("saveBtn").addEventListener("click", () => {
    if (!state.currentVideo) return;
    const id = state.currentVideo.id;
    if (state.watchLater.has(id)) {
      state.watchLater.delete(id);
      showToast("Removed from Watch Later");
    } else {
      state.watchLater.add(id);
      showToast("⏰ Saved to Watch Later");
    }
  });

  // Subscribe button
  $("subscribeBtn").addEventListener("click", () => {
    if (!state.currentVideo) return;
    const ch = state.currentVideo.channel;
    if (state.subscribed.has(ch)) {
      state.subscribed.delete(ch);
      $("subscribeBtn").textContent = "Subscribe";
      $("subscribeBtn").classList.remove("subscribed");
      showToast(`Unsubscribed from ${ch}`);
    } else {
      state.subscribed.add(ch);
      $("subscribeBtn").textContent = "Subscribed ✓";
      $("subscribeBtn").classList.add("subscribed");
      showToast(`🔔 Subscribed to ${ch}`);
    }
  });

  // Share button (all share btns)
  document.querySelectorAll(".share-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
      showToast("🔗 Link copied to clipboard");
    });
  });

  // Tag pills
  document.addEventListener("click", e => {
    if (e.target.classList.contains("tag-pill")) {
      const tag = e.target.textContent.replace("#", "");
      $searchInput.value = tag;
      state.query = tag;
      $detailView.hidden = true;
      $homeView.hidden = false;
      renderGrid();
    }
  });

  // Keyboard nav for cards
  $videoGrid.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".video-card");
      if (card) { e.preventDefault(); openVideo(+card.dataset.id); }
    }
  });
}

/* ── HELPERS ── */
function setFilter(f) {
  state.filter = f;
  renderGrid();
}

function showSuggestions(q) {
  if (!q || q.length < 2) { closeSuggestions(); return; }
  const matches = [
    ...new Set(
      VIDEOS
        .filter(v =>
          v.title.toLowerCase().includes(q.toLowerCase()) ||
          v.channel.toLowerCase().includes(q.toLowerCase()) ||
          v.tags.some(t => t.toLowerCase().includes(q.toLowerCase()))
        )
        .slice(0, 5)
        .map(v => v.title)
    )
  ];
  if (matches.length === 0) { closeSuggestions(); return; }
  $suggestions.innerHTML = matches.map(m => `
    <div class="suggestion-item" tabindex="0">
      <svg class="suggestion-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      ${m}
    </div>`).join("");
  $suggestions.classList.add("open");
  $suggestions.querySelectorAll(".suggestion-item").forEach(item => {
    item.addEventListener("click", () => {
      $searchInput.value = item.textContent.trim();
      state.query = $searchInput.value;
      closeSuggestions();
      if ($homeView.hidden) { $detailView.hidden = true; $homeView.hidden = false; }
      renderGrid();
    });
  });
}

function closeSuggestions() {
  $suggestions.classList.remove("open");
}

let toastTimer;
function showToast(msg) {
  $toast.textContent = msg;
  $toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $toast.classList.remove("show"), 2800);
}
