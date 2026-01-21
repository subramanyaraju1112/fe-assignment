# FE Assignment – User Management Dashboard

This project is a frontend assignment built to demonstrate scalable UI architecture, clean state management, and a smooth user experience when working with large datasets.

---

## Tech Stack

- **React.js (18+)**
  - Component-based UI development
  - Hooks for state and lifecycle management

- **TypeScript**
  - Strong typing for components, Redux state, and API responses
  - Improved maintainability and developer experience

- **Redux Toolkit**
  - Centralized state management
  - Feature-based slice architecture

- **RTK Query**
  - Data fetching and caching
  - Automatic loading and error state handling

- **React Router DOM**
  - Layout-based routing
  - Single-page dashboard structure

- **Tailwind CSS**
  - Utility-first styling
  - Responsive and consistent UI design

- **shadcn/ui**
  - Accessible, reusable UI components
  - Cards, inputs, badges, checkboxes, avatars, separators

---

##  Implemented Functionality (Excluding Virtualization)

### 1. User List (Sidebar)
- Displays a list of users fetched from the API
- Each user card shows:
  - Avatar
  - Full name
  - Email address
- Sidebar uses a fixed width layout for better readability

---

### 2. Search & Filtering
- Text-based search input at the top of the sidebar
- Search works on:
  - User full name
  - Email address
- Search is optimized using `useDeferredValue` to keep typing responsive
- Displays a dynamic count:
  - _“Showing X of Y users”_

---

### 3. User Selection (Single Select)
- Clicking on a user card selects the user
- Selected user details are displayed in the main content area
- Clean master–detail layout pattern

---

### 4. User Selection (Multi Select via Checkbox)
- Each user card includes a checkbox
- Multiple users can be selected simultaneously
- Checkbox interaction is isolated from card click (no accidental navigation)

---

### 5. Selected Users Count Indicator
- Floating indicator displayed at the bottom-right of the Home page
- Shows the total number of selected users
- Indicator appears only when at least one user is selected

---

### 6. User Details View (Home Page)
- Displays detailed information for the selected user:
  - Avatar, name, email
  - Role badge
  - Age, gender, phone number
  - University
  - Address
  - Company and job title
- Uses shadcn/ui components for consistent styling

---

### 7. Loading & Error Handling
- Skeleton loaders displayed while data is being fetched
- Graceful error message shown if API request fails

---

### 8. Clean Architecture & Best Practices
- Feature-based Redux structure
- Separation of concerns between:
  - Layout
  - UI components
  - State management
  - API layer
- Typed Redux hooks for cleaner component code
- No prop drilling between Sidebar and Home

---

