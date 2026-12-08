const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const paths = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bookmark: '<path d="M6 4h12v16l-6-4-6 4z"/>',
  home: '<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book: '<path d="M12 5v15m0-15c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  spark: '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>',
  play: '<path d="m8 5 12 7-12 7z"/>'
};
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));
const icon = (name) => '<i aria-hidden="true" data-icon="' + name + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg></i>';
all("i[data-icon]").forEach((item) => { item.outerHTML = icon(item.dataset.icon); });

const number = new Intl.NumberFormat("ar", { numberingSystem: "arab" });
const courseMap = Object.fromEntries(courses.map((course) => [course.id, course]));
const searchDialog = $("#search-dialog");
const lessonDialog = $("#course-dialog");
const progressDialog = $("#progress-dialog");
const storageKey = "masar-code-completed-v1";
let completed = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
  if (Array.isArray(saved)) completed = new Set(saved.filter((key) => typeof key === "string"));
} catch {}
let activeCategory = "all";
let showAll = false;
let activeCourse;
let activeLesson = 0;
let previousFocus;

function lessonKey(course, index) {
  return course.id + ":" + index;
}

function completedCount(course) {
  return course.lessons.filter((_, index) => completed.has(lessonKey(course, index))).length;
}

function lessonCount(count) {
  if (count === 1) return "درس واحد";
  if (count === 2) return "درسان";
  return number.format(count) + (count <= 10 ? " دروس" : " درسًا");
}

function badge(course) {
  return '<span class="mini" aria-hidden="true" style="--accent:' + course.color + '">' + escapeHtml(course.mark) + '</span>';
}

function resultButton(course, subtitle, lesson = 0) {
  return '<button class="result" data-course="' + course.id + '" data-lesson="' + lesson + '">' +
    badge(course) + '<span><bdi>' + escapeHtml(course.name) + '</bdi><small>' + escapeHtml(subtitle) +
    '</small></span></button>';
}

function showDialog(dialog) {
  const open = $("dialog[open]");
  if (open === dialog) return;
  if (open) open.close();
  else previousFocus = document.activeElement;
  dialog.showModal();
}

all("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) dialog.close();
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if ($("dialog[open]")) return;
    const course = previousFocus?.dataset.course;
    const target = previousFocus?.isConnected ? previousFocus : course && $('#cards [data-course="' + course + '"]');
    target?.focus({ preventScroll: true });
  });
});

const filters = $("#filters");
filters.innerHTML = Object.entries({ all: "كل المسارات", ...categories }).map(([id, name]) =>
  '<button data-category="' + id + '" aria-pressed="' + (id === "all") + '">' + name + '</button>'
).join("");
$("#quick").innerHTML = courses.slice(0, 6).map((course) =>
  '<button data-course="' + course.id + '">' + badge(course) + '<bdi>' + escapeHtml(course.name) + '</bdi></button>'
).join("");

function renderCatalog() {
  const matches = activeCategory === "all" ? courses : courses.filter((course) => course.category === activeCategory);
  const shown = showAll || activeCategory !== "all" ? matches : matches.slice(0, 9);
  const total = matches.reduce((sum, course) => sum + course.lessons.length, 0);
  $("#catalog-count").textContent = number.format(matches.length) + " مسار · " + number.format(total) + " درس";
  $("#cards").innerHTML = shown.map((course) => {
    const progress = completedCount(course);
    const action = progress === course.lessons.length ? "مراجعة المسار" : progress ? "تابع التعلّم" : "ابدأ التعلّم";
    const next = course.lessons.findIndex((_, index) => !completed.has(lessonKey(course, index)));
    return '<button class="card" data-course="' + course.id + '" data-lesson="' + Math.max(0, next) + '">' +
      '<div class="card-top">' + badge(course) + '<span class="topic">' + categories[course.category] + '</span></div>' +
      '<div><h3><bdi>' + escapeHtml(course.name) + '</bdi></h3><p>' + escapeHtml(course.description) + '</p></div>' +
      '<div class="card-bottom"><span>' + icon("book") + lessonCount(course.lessons.length) + '</span><span class="card-action">' + action + '</span></div></button>';
  }).join("");
  $("#show-more").hidden = activeCategory !== "all" || showAll || matches.length <= shown.length;
}
filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  showAll = false;
  all("button", filters).forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  renderCatalog();
});
$("#show-more").addEventListener("click", () => {
  showAll = true;
  renderCatalog();
  $("[data-course='" + courses[9].id + "']", $("#cards"))?.focus({ preventScroll: true });
});
function syncNavigation() {
  all('a.side-link[href^="#"]').forEach((link) => {
    const selected = link.hash === location.hash || (link.getAttribute("href") === "#" && !location.hash);
    link.classList.toggle("current", selected);
    if (selected) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", syncNavigation);
syncNavigation();
renderCatalog();

const aliases = {
  python: "بايثون بيثون", js: "جافاسكريبت جافا سكريبت js", java: "جافا",
  html: "اتش تي ام ال", css: "سي اس اس", sql: "اس كيو ال", cpp: "سي بلس بلس c++",
  cs: "سي شارب c#", php: "بي اتش بي", typescript: "تايب سكريبت ts", react: "رياكت رياكتس",
  rust: "راست رست", go: "جو غو", kotlin: "كوتلن كوتلين", swift: "سويفت", dart: "دارت",
  git: "جيت غيت", nodejs: "نود nodejs"
};
function normalize(value) {
  return value.toLowerCase().normalize("NFKD").replace(/\p{M}|ـ/gu, "").replace(/[أإآ]/gu, "ا").replace(/ى/gu, "ي").trim();
}

function renderSearch() {
  const query = normalize($("#query").value);
  const results = $("#search-results");
  if (!query) {
    results.innerHTML = "<p>مسارات للبدء</p>" + courses.slice(0, 6).map((course) => resultButton(course, course.description)).join("");
    return;
  }
  const terms = query.split(/\s+/);
  const matches = [];
  for (const course of courses) {
    const summary = normalize([course.name, course.description, categories[course.category], aliases[course.id] ?? ""].join(" "));
    if (terms.every((term) => summary.includes(term))) {
      matches.push({ course, subtitle: course.description, lesson: 0, rank: normalize(course.name) === query ? 0 : 1 });
    }
    course.lessons.forEach((lesson, index) => {
      const details = normalize([lesson.title, lesson.body, lesson.exercise ?? "", lesson.code].join(" "));
      if (terms.every((term) => summary.includes(term) || details.includes(term)) && terms.some((term) => details.includes(term))) {
        matches.push({ course, subtitle: lesson.title, lesson: index, rank: 2 });
      }
    });
  }
  results.innerHTML = matches.length
    ? "<p>" + number.format(matches.length) + " نتيجة</p>" + matches.sort((a, b) => a.rank - b.rank)
      .map(({ course, subtitle, lesson }) => resultButton(course, subtitle, lesson)).join("")
    : "<p>لم نجد نتائج مطابقة. جرّب اسمًا أو كلمة أخرى.</p>";
}

function openSearch() {
  renderSearch();
  showDialog(searchDialog);
  $("#query").focus();
  $("#query").select();
}
$("#open-search").addEventListener("click", openSearch);
$("#query").addEventListener("input", renderSearch);
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Enter" && event.target === $("#query")) $(".result", searchDialog)?.click();
});

function openProgress() {
  const tracked = courses.filter((course) => completedCount(course));
  const count = tracked.reduce((total, course) => total + completedCount(course), 0);
  $("#progress-view").innerHTML = count
    ? "<p>الدروس المكتملة على هذا الجهاز: " + number.format(count) + "</p>" + tracked.map((course) => {
      const next = course.lessons.findIndex((_, index) => !completed.has(lessonKey(course, index)));
      return resultButton(course, "المكتمل " + number.format(completedCount(course)) + " من " + number.format(course.lessons.length), Math.max(0, next));
    }).join("")
    : "<p>تُعرض هنا الدروس التي تكملها. ابدأ بأحد المسارات وحدّد الدرس كمكتمل عند الانتهاء.</p>";
  showDialog(progressDialog);
}
$("#open-progress").addEventListener("click", openProgress);
$("#side-progress").addEventListener("click", openProgress);

function renderLesson() {
  const course = activeCourse;
  const lesson = course.lessons[activeLesson];
  const done = completed.has(lessonKey(course, activeLesson));
  const quiz = lesson.quiz ? '<form id="quiz"><fieldset><legend>' + escapeHtml(lesson.quiz.question) + '</legend>' +
    lesson.quiz.options.map((option, index) => '<label><input type="radio" name="answer" value="' + index +
    '" required> <bdi>' + escapeHtml(option) + '</bdi></label>').join("") +
    '</fieldset><div class="lesson-actions"><button>تحقّق من الإجابة</button></div><p class="feedback" aria-live="polite" id="feedback"></p></form>' : "";
  $("#course-view").innerHTML = '<div class="dialog-top"><div class="lesson-head">' + badge(course) +
    '<div><h2 id="course-heading"><bdi>' + escapeHtml(course.name) + '</bdi></h2><small>' + categories[course.category] + '</small></div></div>' +
    '<button class="close" data-close aria-label="إغلاق">×</button></div><div class="lesson-grid"><nav class="lesson-menu" aria-label="دروس المسار">' +
    course.lessons.map((item, index) => '<button data-chapter="' + index + '" aria-current="' + (index === activeLesson) + '">' +
      (completed.has(lessonKey(course, index)) ? '✓ ' : '') + escapeHtml(item.title) + '</button>').join("") +
    '</nav><article class="lesson-body"><h3 tabindex="-1" id="lesson-heading">' + escapeHtml(lesson.title) + '</h3><p>' + escapeHtml(lesson.body) +
    '</p><div class="lesson-code"><div class="code-label">مثال عملي</div><pre tabindex="0"><code>' + escapeHtml(lesson.code) + '</code></pre></div>' +
    (lesson.exercise ? '<div class="lesson-practice"><strong>جرّب بنفسك</strong><p>' + escapeHtml(lesson.exercise) + '</p></div>' : "") + quiz +
    '<div class="lesson-actions"><button id="done-lesson"' + (done ? ' disabled' : '') + '>' + (done ? '✓ اكتمل الدرس' : 'تحديد الدرس كمكتمل') +
    '</button>' + (activeLesson + 1 < course.lessons.length ? '<button data-chapter="' + (activeLesson + 1) + '">الدرس التالي</button>' : '') +
    '<a href="codes.html?course=' + encodeURIComponent(course.id) + '&amp;lesson=' + activeLesson + '">افتح المثال في مكتبة الأكواد</a></div><p id="save-status" class="feedback" role="status"></p></article></div>';
}

function openLesson(id, index) {
  const course = courseMap[id];
  if (!course?.lessons) return;
  activeCourse = course;
  activeLesson = Number.isInteger(index) && course.lessons[index] ? index : 0;
  renderLesson();
  showDialog(lessonDialog);
  $("#lesson-heading").focus();
}

document.addEventListener("click", (event) => {
  const courseButton = event.target.closest("[data-course]");
  if (courseButton) openLesson(courseButton.dataset.course, Number(courseButton.dataset.lesson ?? 0));
});

const directLesson = new URLSearchParams(location.search);
if (directLesson.has("course")) openLesson(directLesson.get("course"), Number(directLesson.get("lesson")));

lessonDialog.addEventListener("click", (event) => {
  const chapter = event.target.closest("[data-chapter]");
  if (chapter) {
    activeLesson = Number(chapter.dataset.chapter);
    renderLesson();
    $("#lesson-heading").focus();
  }
  if (!event.target.closest("#done-lesson")) return;
  completed.add(lessonKey(activeCourse, activeLesson));
  let persisted = false;
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
    persisted = true;
  } catch {}
  const button = $("#done-lesson");
  button.textContent = "✓ اكتمل الدرس";
  button.disabled = true;
  const chapterButton = $(".lesson-menu [aria-current=true]");
  chapterButton.textContent = "✓ " + chapterButton.textContent;
  chapterButton.focus();
  $("#save-status").classList.toggle("ok", persisted);
  $("#save-status").textContent = persisted ? "حُفظ التقدّم على هذا الجهاز." : "سُجّل التقدّم لهذه الجلسة.";
  renderCatalog();
});

lessonDialog.addEventListener("submit", (event) => {
  if (event.target.id !== "quiz") return;
  event.preventDefault();
  const { quiz } = activeCourse.lessons[activeLesson];
  const answer = new FormData(event.target).get("answer");
  const correct = quiz.options[Number(answer)] === quiz.correct;
  const feedback = $("#feedback");
  feedback.textContent = correct ? "إجابة صحيحة." : "راجع المثال ثم جرّب مرة أخرى.";
  feedback.classList.toggle("ok", correct);
});

let demoTimer;
$("#run-demo").addEventListener("click", () => {
  const output = $("#demo-result");
  clearTimeout(demoTimer);
  output.classList.remove("flash");
  output.textContent = "";
  demoTimer = setTimeout(() => {
    output.textContent = "Hello, World!";
    output.classList.add("flash");
  }, 140);
});
