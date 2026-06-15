// TODO: Store all users in this variable after fetching
let allUsers = [];

// Elements from DOM
const userListEl = document.getElementById('user-list');
const departmentFiltersEl = document.getElementById('department-filters');
const searchInputEl = document.getElementById('search-input');
const errorMessageEl = document.getElementById('error-message');
const darkModeToggleEl = document.getElementById('dark-mode-toggle');

// TODO: Implement fetchUsers() — load data/users.json using fetch
const fetchUsers = async () => {
  try {
    // ซ่อนข้อความ Error ก่อนเริ่มดึงข้อมูล
    errorMessageEl.style.display = 'none';
    
    // ดึงข้อมูลจาก data/users.json
    const response = await fetch('data/users.json');
    
    // ตรวจสอบว่า Response โอเคไหม
    if (!response.ok) {
      throw new Error('ไม่สามารถโหลดข้อมูลผู้ใช้งานได้ (Network response was not ok)');
    }
    
    // แปลงข้อมูลเป็น JSON และเก็บเข้าตัวแปร allUsers
    allUsers = await response.json();
    
    // แสดงผลข้อมูลพนักงานและปุ่มแผนก
    renderUsers(allUsers);
    renderDepartmentButtons();
    
  } catch (error) {
    // กรณีเกิดข้อผิดพลาด ให้แสดง Error Message
    errorMessageEl.textContent = `เกิดข้อผิดพลาด: ${error.message}`;
    errorMessageEl.style.display = 'block';
  }
};

// TODO: Implement renderUsers(users) — display user cards
const renderUsers = (users) => {
  // ใช้ .map() เพื่อแปลงข้อมูลอาร์เรย์ของแต่ละคนให้กลายเป็น HTML Card
  const userCardsHTML = users.map(user => `
    <div class="user-card">
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Department:</strong> ${user.department}</p>
      <p><strong>Role:</strong> ${user.role}</p>
    </div>
  `).join(''); // .join('') เพื่อรวมอาร์เรย์ของสตริงให้เป็นสตริงยาวสตริงเดียว
  
  // นำ HTML ที่สร้างเสร็จไปใส่ในดิฟ #user-list
  userListEl.innerHTML = userCardsHTML || '<p>ไม่พบข้อมูลผู้ใช้งาน</p>';
};

// TODO: Implement renderDepartmentButtons() — create filter buttons
const renderDepartmentButtons = () => {
  // ดึงรายชื่อแผนกที่ไม่ซ้ำกันออกมา (Unique Departments) ด้วย Set
  const departments = ['All', ...new Set(allUsers.map(user => user.department))];
  
  // สร้างปุ่ม HTML ของแต่ละแผนก
  departmentFiltersEl.innerHTML = departments.map(dept => `
    <button class="${dept === 'All' ? 'active' : ''}" data-dept="${dept}">${dept}</button>
  `).join('');

  // ใส่ Event Listener ให้กับปุ่มทั้งหมดที่สร้างขึ้นมา
  const buttons = departmentFiltersEl.querySelectorAll('button');
  buttons.forEach(button => {
    button.addEventListener('click', (e) => {
      // ลบคลาส active จากปุ่มเดิมทั้งหมด แล้วเอามาใส่ที่ปุ่มที่ถูกกด
      buttons.forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      
      const selectedDept = e.target.getAttribute('data-dept');
      
      // กรองข้อมูลตามแผนกที่เลือก
      if (selectedDept === 'All') {
        renderUsers(allUsers);
      } else {
        const filteredUsers = allUsers.filter(user => user.department === selectedDept);
        renderUsers(filteredUsers);
      }
      
      // ล้างค่าในช่องค้นหาเวลาเปลี่ยนแผนกเพื่อป้องกันการสับสน
      searchInputEl.value = '';
    });
  });
};

// TODO: Add an 'input' event listener to #search-input
searchInputEl.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  
  // กรองข้อมูลด้วยชื่อหรืออีเมล (ไม่สนใจอักษรพิมพ์เล็ก-พิมพ์ใหญ่)
  const filteredUsers = allUsers.filter(user => 
    user.name.toLowerCase().includes(searchTerm) || 
    user.email.toLowerCase().includes(searchTerm)
  );
  
  // แสดงผลลัพธ์ที่ค้นพบ
  renderUsers(filteredUsers);
  
  // ปลด Active ของปุ่มแผนก (เพราะตอนนี้เรากำลังค้นหาแบบรวมทั้งหมด)
  const buttons = departmentFiltersEl.querySelectorAll('button');
  buttons.forEach(btn => btn.classList.remove('active'));
  if(buttons[0]) buttons[0].classList.add('active'); // ให้กลับมาไฮไลท์ที่ "All"
});

// TODO: Implement dark mode toggle
darkModeToggleEl.addEventListener('click', () => {
  // เปิด/ปิด คลาส 'dark-mode' ที่ตัว <body>
  document.body.classList.toggle('dark-mode');
  
  // เช็คสถานะปัจจุบันเพื่อเปลี่ยนข้อความบนปุ่ม
  if (document.body.classList.contains('dark-mode')) {
    darkModeToggleEl.textContent = 'Light Mode';
  } else {
    darkModeToggleEl.textContent = 'Dark Mode';
  }
});

// Load users when the page loads
fetchUsers();