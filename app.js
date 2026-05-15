// TODO: Store all users in this variable after fetching
let allUsers = [];

// TODO: Implement fetchUsers() — load data/users.json using fetch
// - Use async/await
// - Check response.ok
// - Handle errors with try/catch
// - Call renderUsers() and renderDepartmentButtons() on success
// - Show error message on failure
const fetchUsers = async () => {
  // Your code here
};

// TODO: Implement renderUsers(users) — display user cards
// - Use .map() to create HTML for each user
// - Set innerHTML of #user-list
// - Each card needs: name (h3), email, department, role
const renderUsers = (users) => {
  // Your code here
};

// TODO: Implement renderDepartmentButtons() — create filter buttons
// - Extract unique departments from allUsers
// - Create an "All" button plus one button per department
// - Add click handlers that filter allUsers by department
const renderDepartmentButtons = () => {
  // Your code here
};

// TODO: Add an 'input' event listener to #search-input
// - Filter allUsers by name or email (case-insensitive)
// - Call renderUsers() with the filtered array

// TODO: Implement dark mode toggle
// - Add a 'click' event listener to #dark-mode-toggle
// - Toggle 'dark-mode' class on document.body
// - Update button text

// Load users when the page loads
fetchUsers();
