let allUsers = [];

const fetchUsers = async () => {
  try {
    const response = await fetch("./data/users.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to load users`);
    }
    allUsers = await response.json();
    renderUsers(allUsers);
    renderDepartmentButtons();
  } catch (error) {
    const errorEl = document.getElementById("error-message");
    errorEl.textContent = `Error: ${error.message}`;
    errorEl.style.display = "block";
  }
};

const renderUsers = (users) => {
  const container = document.getElementById("user-list");
  if (users.length === 0) {
    container.innerHTML = "<p>No users found.</p>";
    return;
  }
  container.innerHTML = users
    .map(
      (user) => `
      <div class="user-card">
        <h3>${user.name}</h3>
        <p>${user.email}</p>
        <p><strong>${user.department}</strong> — ${user.role}</p>
      </div>
    `,
    )
    .join("");
};

const renderDepartmentButtons = () => {
  const container = document.getElementById("department-filters");
  const departments = [...new Set(allUsers.map((u) => u.department))];

  const allBtn = document.createElement("button");
  allBtn.textContent = "All";
  allBtn.classList.add("active");
  allBtn.addEventListener("click", () => {
    renderUsers(allUsers);
    container.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    allBtn.classList.add("active");
  });
  container.appendChild(allBtn);

  departments.forEach((dept) => {
    const btn = document.createElement("button");
    btn.textContent = dept;
    btn.addEventListener("click", () => {
      const filtered = allUsers.filter((u) => u.department === dept);
      renderUsers(filtered);
      container.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
    container.appendChild(btn);
  });
};

const searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = allUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query),
  );
  renderUsers(filtered);
});

const toggleBtn = document.getElementById("dark-mode-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  toggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
});

fetchUsers();
