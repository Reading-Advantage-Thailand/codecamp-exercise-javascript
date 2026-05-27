// TODO: Store all users in this variable after fetching
let allUsers = [];
let currentDepartment = "All"; // ตัวแปรซัพพอร์ตเพื่อช่วยให้ระบบปุ่มกับช่องค้นหาทำงานร่วมกันได้ราบรื่น

// TODO: Implement fetchUsers() — load data/users.json using fetch
// - Use async/await
// - Check response.ok
// - Handle errors with try/catch
// - Call renderUsers() and renderDepartmentButtons() on success
// - Show error message on failure
const fetchUsers = async () => {
  try {
    const response = await fetch("data/users.json");
    
    // ตรวจสอบความสมบูรณ์ของ Response
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    allUsers = await response.json();
    
    // แสดงผลและสร้างปุ่มตัวกรองเมื่อทำงานสำเร็จ
    renderUsers(allUsers);
    renderDepartmentButtons();
    
  } catch (error) {
    // แสดงข้อความเตือนความผิดพลาดบนหน้าเว็บหากโหลดข้อมูลไม่สำเร็จ
    const userListContainer = document.querySelector("#user-list");
    if (userListContainer) {
      userListContainer.innerHTML = `
        <div class="error-message" style="color: #ef4444; text-align: center; font-weight: bold; padding: 20px;">
          ❌ ไม่สามารถดึงข้อมูลพนักงานได้: ${error.message}
        </div>
      `;
    }
    console.error("Error fetching users:", error);
  }
};

// TODO: Implement renderUsers(users) — display user cards
// - Use .map() to create HTML for each user
// - Set innerHTML of #user-list
// - Each card needs: name (h3), email, department, role
const renderUsers = (users) => {
  const userListContainer = document.querySelector("#user-list");
  if (!userListContainer) return;

  if (users.length === 0) {
    userListContainer.innerHTML = `<div style="text-align: center; color: #94a3b8; width: 100%;">❌ ไม่พบข้อมูลรายชื่อพนักงาน</div>`;
    return;
  }

  // ใช้ .map() แปลงข้อมูลเป็นกลุ่มโครงสร้าง HTML Cards ตามเกณฑ์สากล
  userListContainer.innerHTML = users.map(user => `
    <div class="user-card">
      <h3>${user.name}</h3>
      <p>📧 Email: ${user.email}</p>
      <p>💼 Role: ${user.role}</p>
      <span class="dept-tag">${user.department}</span>
    </div>
  `).join(""); // ใช้ .join("") เพื่อลบเครื่องหมายจุลภาค (,) ที่คั่นระหว่างอาเรย์ออกไป
};

// ตัวแปรฟังก์ชันตัวกลางสำหรับคำนวณการกรองร่วมกันระหว่าง Search และ Department
const filterAndRender = () => {
  const searchInput = document.querySelector("#search-input");
  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : "";

  const filtered = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm) || user.email.toLowerCase().includes(searchTerm);
    const matchesDept = currentDepartment === "All" || user.department === currentDepartment;
    return matchesSearch && matchesDept;
  });

  renderUsers(filtered);
};

// TODO: Implement renderDepartmentButtons() — create filter buttons
// - Extract unique departments from allUsers
// - Create an "All" button plus one button per department
// - Add click handlers that filter allUsers by department
const renderDepartmentButtons = () => {
  const filterContainer = document.querySelector("#filter-container") || document.querySelector(".filter-buttons");
  if (!filterContainer) return;

  // ดึงรายชื่อแผนกที่ไม่ซ้ำกันออกมาด้วยโครงสร้างแบบ Set
  const uniqueDepartments = ["All", ...new Set(allUsers.map(user => user.department))];

  // เรนเดอร์สร้างปุ่มตัวกรองแผนกออกมาบนหน้าเว็บ
  filterContainer.innerHTML = uniqueDepartments.map(dept => `
    <button class="btn-filter ${dept === currentDepartment ? 'active' : ''}" data-dept="${dept}">
      ${dept}
    </button>
  `).join("");

  // ผูก Event ดักฟังคำสั่งคลิกเลือกแผนก
  filterContainer.querySelectorAll(".btn-filter").forEach(button => {
    button.addEventListener("click", (event) => {
      // สลับสถานะไฮไลต์ของคลาส Active บนปุ่ม
      filterContainer.querySelectorAll(".btn-filter").forEach(btn => btn.classList.remove("active"));
      event.target.classList.add("active");

      // กำหนดค่าแผนกปัจจุบันและทำการอัปเดตสีกรองการ์ดหน้าจอ
      currentDepartment = event.target.getAttribute("data-dept");
      filterAndRender();
    });
  });
};

// TODO: Add an 'input' event listener to #search-input
// - Filter allUsers by name or email (case-insensitive)
// - Call renderUsers() with the filtered array
const searchInputElement = document.querySelector("#search-input");
if (searchInputElement) {
  searchInputElement.addEventListener("input", () => {
    filterAndRender(); // ทำการประมวลผลคำนวณกรองสดในทุกๆ จังหวะการกดแป้นพิมพ์
  });
}

// TODO: Implement dark mode toggle
// - Add a 'click' event listener to #dark-mode-toggle
// - Toggle 'dark-mode' class on document.body
// - Update button text
const darkModeToggleBtn = document.querySelector("#dark-mode-toggle");
if (darkModeToggleBtn) {
  darkModeToggleBtn.addEventListener("click", () => {
    // สลับคลาสโหมดมืดที่โครงสร้างหลัก body
    document.body.classList.toggle("dark-mode");
    
    // ตรวจสอบและอัปเดตข้อความแสดงผลบนหน้าปุ่ม
    const isDarkModeActive = document.body.classList.contains("dark-mode");
    darkModeToggleBtn.textContent = isDarkModeActive ? "☀️ Light Mode" : "🌙 Dark Mode";
  });
}

// Load users when the page loads
fetchUsers();