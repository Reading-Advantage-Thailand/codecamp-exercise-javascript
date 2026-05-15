# Codecamp Exercise: JavaScript Fundamentals

## Learning Objectives

- Use `const` and `let` for variable declarations (never `var`)
- Write functions using arrow syntax and understand scope/closures
- Select and modify DOM elements with `querySelector` and `classList`
- Handle events with `addEventListener` and `event.preventDefault()`
- Use array methods: `map`, `filter`, `find`, `reduce`
- Make HTTP requests with `fetch` and handle errors with `try/catch`

## Exercise Instructions

### Build a Dynamic Searchable User List

1. **Fork** this repository and **clone** your fork
2. Open the project files and complete the TODO sections

#### Step 1: Load Data
- Open `app.js` and implement `fetchUsers()` to load `data/users.json` using `fetch`
- Handle errors with `try/catch` and check `response.ok`

#### Step 2: Render User Cards
- Implement `renderUsers(users)` to display each user as a card in the `#user-list` container
- Use `document.createElement` or template literals with `innerHTML`
- Each card should show: name, email, department, and role

#### Step 3: Search Filter
- Add an `input` event listener to the search box (`#search-input`)
- Filter users by name or email using `.filter()` and `.includes()`
- Re-render the filtered list on every keystroke

#### Step 4: Department Filter
- Implement `renderDepartmentButtons()` to create filter buttons from unique departments
- Add click handlers that filter by department
- Add an "All" button that clears the filter

#### Step 5: Dark Mode Toggle
- Implement the dark mode toggle button to add/remove a `dark-mode` class on `<body>`
- Update button text based on current mode

## Acceptance Criteria

- [ ] Users load from `data/users.json` on page load
- [ ] User cards display name, email, department, and role
- [ ] Search input filters users in real-time
- [ ] Department buttons filter users by department
- [ ] Error message displays if fetch fails
- [ ] Dark mode toggle works
- [ ] No use of `var` — only `const` and `let`
- [ ] Arrow functions used for all callbacks

## File Structure

```
codecamp-exercise-javascript/
├── README.md
├── LICENSE
├── .gitignore
├── index.html          # Page structure (provided)
├── styles.css          # Styles (provided)
├── app.js              # Your JavaScript code (complete the TODOs)
└── data/
    └── users.json      # Sample user data
```
