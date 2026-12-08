const courseSelect = document.getElementById("course-select");
const lessonSelect = document.getElementById("lesson-select");
const snippet = document.getElementById("snippet");
const statusLine = document.getElementById("copy-status");
const params = new URLSearchParams(location.search);

courseSelect.replaceChildren(...courses.map((course) => new Option(course.name, course.id)));
const requestedCourse = courses.find((course) => course.id === params.get("course"));
courseSelect.value = (requestedCourse ?? courses[0]).id;

function selectedCourse() {
  return courses.find((course) => course.id === courseSelect.value);
}

function showExample() {
  const course = selectedCourse();
  const index = Number(lessonSelect.value);
  const lesson = course.lessons[index];
  document.getElementById("snippet-title").textContent = course.name + " · " + lesson.title;
  snippet.textContent = lesson.code;
  statusLine.textContent = "";
  const query = new URLSearchParams({ course: course.id, lesson: String(index) });
  document.getElementById("back-to-lesson").href = "index.html?" + query;
  return lesson;
}

function listLessons(index = 0) {
  const course = selectedCourse();
  lessonSelect.replaceChildren(...course.lessons.map((lesson, position) => new Option(lesson.title, String(position))));
  lessonSelect.value = String(course.lessons[index] ? index : 0);
  showExample();
}

courseSelect.addEventListener("change", () => listLessons());
lessonSelect.addEventListener("change", showExample);
listLessons(requestedCourse ? Number(params.get("lesson")) : 0);

document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(snippet.textContent);
    statusLine.textContent = "نُسخ المثال.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(snippet);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusLine.textContent = "حُدّد المثال. اضغط Ctrl+C أو استخدم أمر النسخ.";
  }
});

document.getElementById("download").addEventListener("click", () => {
  const content = new Blob([snippet.textContent + "\n"], { type: "text/plain;charset=utf-8" });
  downloadFile(content, selectedCourse().id + "-" + (Number(lessonSelect.value) + 1) + ".txt");
});
