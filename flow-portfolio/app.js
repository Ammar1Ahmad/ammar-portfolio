"use strict";
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const menu = $(".menu"),
  nav = $("#navigation");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("open");
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  nav.classList.toggle("open", open);
});
$$("a", nav).forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) closeMenu();
});
matchMedia("(min-width:781px)").addEventListener("change", closeMenu);
const projects = {
  medcloud: {
    title: "MedCloudAI",
    period: "Jul 2025 – Jan 2026",
    description:
      "Cloud-based smart healthcare monitoring using machine learning.",
    overview:
      "A healthcare platform connecting patient monitoring with cloud services and machine learning. The project brings together secure access, health records, appointments, and early alerts in a modular application.",
    highlights: [
      "Designed REST APIs for patient management, appointments, electronic health records, and doctor consultation.",
      "Developed ML pipelines to process vital signs for health risk prediction and anomaly detection.",
      "Used AWS EC2 and S3, role-based access control, and secure authentication.",
      "Containerized backend services with Docker and supported automated build, test, and deployment workflows.",
      "Integrated monitoring and secure logging to support troubleshooting and reliability.",
    ],
    stack: [
      "AWS EC2 & S3",
      "Docker",
      "REST APIs",
      "Machine learning",
      "RBAC",
      "CI/CD",
    ],
    takeaway:
      "The work connected application development, intelligent monitoring, and cloud delivery in one system. It also informed a research publication in JOIREM.",
    links: [
      ["Visit live project", "https://medcloudai.lovable.app"],
      ["View source code", "https://github.com/Ammar1Ahmad/medcloudai"],
      ["Read research", "https://doi.org/10.5281/zenodo.19427224"],
    ],
  },
  cloudops: {
    title: "CloudOps AI",
    period: "Personal project",
    description: "A practical assistant for understanding cloud operations.",
    overview:
      "CloudOps AI explores how an AI assistant can make cloud infrastructure easier to understand. The project focuses on read-only AWS and GitHub integration, bringing operational context into one place.",
    highlights: [
      "Connect cloud infrastructure and repository context.",
      "Explore resources through a read-only approach.",
      "Develop a clearer experience for asking questions about cloud operations.",
    ],
    stack: ["AWS", "GitHub", "AI workflows", "Cloud operations"],
    takeaway:
      "An ongoing exploration of how to make operational information more accessible to engineers. The portfolio preview illustrates the interface direction.",
    links: [["Visit project website", "https://cloudopsai.lovable.app"]],
  },
  devops: {
    title: "DevOpsCloudAI",
    period: "Personal project",
    description: "A practical path through cloud and DevOps learning.",
    overview:
      "A learning platform concept that brings cloud engineering topics into a clear, structured path. The focus is on helping learners connect fundamentals with hands-on work.",
    highlights: [
      "Organize learning across cloud, containers, delivery, and operations.",
      "Connect technical topics to practical engineering workflows.",
      "Present learning paths with clear navigation and approachable explanations.",
    ],
    stack: ["Cloud engineering", "DevOps", "Learning experience"],
    takeaway:
      "A project shaped by my own learning journey. The portfolio preview illustrates a curriculum experience; visit the project to explore its current version.",
    links: [["Visit project website", "https://devopscloudai.lovable.app"]],
  },
};
const dialog = $("#project-dialog");
let trigger;
$$("[data-project]").forEach((button) =>
  button.addEventListener("click", () => {
    const p = projects[button.dataset.project];
    trigger = button;
    $("#dialog-content").innerHTML =
      `<span class="modal-period">${p.period}</span><h2 id="dialog-title">${p.title}</h2><p class="modal-description">${p.description}</p><p>${p.overview}</p><h3>The work involved</h3><ul>${p.highlights.map((t) => `<li>${t}</li>`).join("")}</ul><h3>Tools & focus</h3><div class="skill-tags">${p.stack.map((t) => `<span>${t}</span>`).join("")}</div><h3>What connects it all</h3><p>${p.takeaway}</p><div class="modal-links">${p.links.map(([name, url], i) => `<a class="button ${i === 0 ? "dark" : "secondary"}" href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`).join("")}</div><p class="modal-note">Project images on this portfolio are illustrative interface previews.</p>`;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    dialog.scrollTop = 0;
    $("#close-dialog").focus();
  }),
);
$("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  trigger?.focus({ preventScroll: true });
});
dialog.addEventListener("click", (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom)
  )
    dialog.close();
});
const credentials = [
  ["Oracle", "OCI Certified Architect Associate", "2025–2026", "Certification"],
  ["AWS", "AWS Cloud Practitioner Essentials", "2026", "Training course"],
  ["Microsoft", "Introduction to DevOps", "2026", "Learning credential"],
  ["Oracle", "Agentic AI Foundations Associate", "2025–2026", "Certification"],
  ["Microsoft", "AI in Healthcare (NCVET)", "2026", "Learning credential"],
  ["NASSCOM", "AI DevOps Analyst", "2026", "Skill India Digital Hub"],
  ["Oracle", "OCI AI Foundations Associate", "2025–2026", "Certification"],
  [
    "Microsoft",
    "AI Concepts for Developers and Technology Professionals",
    "2026",
    "Learning credential",
  ],
  ["NASSCOM", "Software Product Developer", "2026", "Skill India Digital Hub"],
  ["NASSCOM", "Network Security Engineer", "2026", "Skill India Digital Hub"],
  ["HackerRank", "SQL (Advanced)", "2025", "Skill certification"],
  ["HackerRank", "Python (Basic)", "2025", "Skill certification"],
];
let provider = "All",
  showAll = false;
const more = $("#credentials-more");
function renderCredentials() {
  const list = credentials.filter(
      (c) => provider === "All" || c[0] === provider,
    ),
    visible = provider === "All" && !showAll ? list.slice(0, 6) : list;
  $("#credential-grid").innerHTML = visible
    .map(
      ([p, n, d, t]) =>
        `<article class="credential-card"><div class="credential-top"><span class="credential-provider"><span class="provider-mark" aria-hidden="true">${p[0]}</span>${p}</span><span class="credential-date">${d}</span></div><h3>${n}</h3><span class="credential-type">${t}</span></article>`,
    )
    .join("");
  $("#credential-count").textContent =
    (visible.length < list.length
      ? `${visible.length} of ${list.length}`
      : list.length) + ` credential${list.length !== 1 ? "s" : ""}`;
  more.hidden = provider !== "All";
  more.textContent = showAll
    ? "Show fewer credentials"
    : "Show all 12 credentials";
  more.setAttribute("aria-expanded", String(showAll));
}
$$("[data-provider]").forEach((b) =>
  b.addEventListener("click", () => {
    provider = b.dataset.provider;
    $$("[data-provider]").forEach((x) => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    renderCredentials();
  }),
);
more.addEventListener("click", () => {
  const collapsing = showAll;
  showAll = !showAll;
  renderCredentials();
  if (collapsing)
    $("#credentials").scrollIntoView({
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
});
renderCredentials();
const chapters = [
  [
    "A foundation in science. A future in engineering.",
    "M S College, Siwan · Integral University, Lucknow",
    "Completed Intermediate in Physics, Chemistry and Mathematics in 2022, then began a B.Tech in Computer Science Engineering at Integral University.",
  ],
  [
    "Moving from datasets to decisions.",
    "YBI Foundation · Jul 2024",
    "A Data Science & AI/ML internship brought hands-on experience with Python, data preparation, feature engineering, and machine learning models.",
  ],
  [
    "Bringing cloud and healthcare together.",
    "Healthcare monitoring project · Jul 2025 – Jan 2026",
    "Started building a cloud-based smart healthcare monitoring system, connecting application development, patient data, and machine learning.",
  ],
  [
    "A degree, an internship, and a wider perspective.",
    "Integral University · DigiCoders Technologies",
    "Completed my B.Tech in Computer Science Engineering (2022–2026) and a software engineering internship (Jan–Jun 2026), working across applications, APIs, and cloud deployments.",
  ],
];
function selectChapter(index, focus = false) {
  const [title, place, text] = chapters[index],
    tabs = $$("[data-chapter]");
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", String(index === i));
    tab.tabIndex = index === i ? 0 : -1;
  });
  const panel = $("#journey-panel");
  panel.setAttribute("aria-labelledby", `journey-tab-${index}`);
  panel.innerHTML = `<div><h4>${title}</h4><small>${place}</small></div><p>${text}</p>`;
  if (focus) tabs[index].focus();
}
$$("[data-chapter]").forEach((t, i) => {
  t.addEventListener("click", () => selectChapter(i));
  t.addEventListener("keydown", (e) => {
    let next;
    if (e.key === "ArrowRight") next = (i + 1) % 4;
    if (e.key === "ArrowLeft") next = (i + 3) % 4;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = 3;
    if (next !== undefined) {
      e.preventDefault();
      selectChapter(next, true);
    }
  });
});
selectChapter(3);
let toastTimer;
function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 4000);
}
$("#copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("ammarahmad7651@gmail.com");
    toast("Email address copied");
  } catch {
    toast("Email: ammarahmad7651@gmail.com");
  }
});
const navLinks = $$("nav a");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting)
        navLinks.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle("current", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
    });
  },
  { rootMargin: "-15% 0px -60% 0px" },
);
navLinks.forEach((a) => observer.observe($(a.hash)));
// One slow procedural thread field. Motion stops offscreen and in hidden tabs.
const canvas = $("#flow"),
  ctx = canvas.getContext("2d"),
  motion = $("#motion-toggle");
let paused = reducedMotion.matches,
  visible = true,
  width = 0,
  height = 0,
  frame = null,
  last = 0,
  phase = 0,
  pointer = { x: 0, y: 0 },
  target = { x: 0, y: 0 };
function draw() {
  if (!ctx || !width || !height) return;
  ctx.clearRect(0, 0, width, height);
  const mobile = width < 780,
    lines = mobile ? 46 : 68;
  for (let l = 0; l < lines; l++) {
    const q = l / (lines - 1);
    ctx.beginPath();
    for (let s = 0; s <= 125; s++) {
      const x = s / 125,
        rise = Math.pow(
          Math.max(0, x - (mobile ? 0.12 : 0.31)) / (mobile ? 0.88 : 0.69),
          2.35,
        ),
        wave = Math.sin(x * 5.3 + phase * 0.32 + q * 2.5) * (mobile ? 16 : 22),
        y =
          height * (0.98 + q * 0.2) -
          rise * height * (0.4 + q * 1.02) +
          wave +
          Math.sin(x * 8 - phase * 0.23 + q) * 12 +
          pointer.y * rise * 13,
        px = x * width + pointer.x * rise * 10;
      if (s === 0) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.strokeStyle =
      l === Math.round(lines * 0.53)
        ? "rgba(232,161,141,.7)"
        : `rgba(166,215,199,${0.12 + q * 0.22})`;
    ctx.lineWidth = l === Math.round(lines * 0.53) ? 1.45 : 0.75;
    ctx.stroke();
  }
}
function resize() {
  const r = canvas.getBoundingClientRect();
  width = r.width;
  height = r.height;
  const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * d);
  canvas.height = Math.round(height * d);
  ctx.setTransform(d, 0, 0, d, 0, 0);
  draw();
}
function animate(time) {
  frame = null;
  if (paused || !visible || document.hidden) return;
  if (time - last > 32) {
    phase += 0.018;
    pointer.x += (target.x - pointer.x) * 0.035;
    pointer.y += (target.y - pointer.y) * 0.035;
    draw();
    last = time;
  }
  frame = requestAnimationFrame(animate);
}
function sync() {
  if (frame) cancelAnimationFrame(frame);
  frame = null;
  if (!paused && visible && !document.hidden)
    frame = requestAnimationFrame(animate);
  motion.setAttribute("aria-pressed", String(paused));
  $("span", motion).textContent = paused ? "Play motion" : "Pause motion";
  $("svg", motion).innerHTML = paused
    ? '<path d="m8 5 11 7-11 7V5Z"/>'
    : '<path d="M9 5v14M15 5v14"/>';
}
motion.addEventListener("click", () => {
  paused = !paused;
  sync();
});
reducedMotion.addEventListener("change", () => {
  paused = reducedMotion.matches;
  sync();
  draw();
});
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver((e) => {
  visible = e[0].isIntersecting;
  sync();
}).observe($(".hero"));
document.addEventListener("visibilitychange", sync);
$(".hero").addEventListener("pointermove", (e) => {
  const r = canvas.getBoundingClientRect();
  target = {
    x: (e.clientX - r.left) / width - 0.5,
    y: (e.clientY - r.top) / height - 0.5,
  };
});
$(".hero").addEventListener("pointerleave", () => {
  target = { x: 0, y: 0 };
});
resize();
sync();
