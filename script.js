const courses = [
  { title: "Web Design Basics", icon: "🎨", category: "Design", lessons: 8, description: "Learn the building blocks of clear, attractive web pages." },
  { title: "Coding with JavaScript", icon: "💻", category: "Technology", lessons: 12, description: "Make websites interactive with your first lines of code." },
  { title: "Study Skills", icon: "📚", category: "Personal growth", lessons: 6, description: "Build simple habits to plan, focus, and remember more." },
  { title: "Digital Photography", icon: "📷", category: "Creative", lessons: 9, description: "Practice composition and take more thoughtful photos." }
];

const list = document.querySelector("#course-list");
const search = document.querySelector("#search");
const completed = new Set();

function showCourses(query = "") {
  const matching = courses.filter(course =>
    `${course.title} ${course.category} ${course.description}`.toLowerCase().includes(query.toLowerCase())
  );

  list.innerHTML = matching.length ? matching.map(course => `
    <article class="card">
      <div class="icon">${course.icon}</div>
      <div class="meta">${course.category} · ${course.lessons} lessons</div>
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <button data-course="${course.title}">
        ${completed.has(course.title) ? "In progress ✓" : "Start learning"}
      </button>
    </article>
  `).join("") : "<p>No courses match your search. Try another word.</p>";
}

search.addEventListener("input", event => showCourses(event.target.value));
list.addEventListener("click", event => {
  const title = event.target.dataset.course;
  if (!title) return;
  completed.add(title);
  showCourses(search.value);
});

showCourses();
