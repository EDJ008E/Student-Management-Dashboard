# Student Management Dashboard

A modern, frontend-only React web application for managing student information with a beautiful UI, animated 3D background, and full dark mode support.

## Features

### Core Functionality
- **Student Directory**: View all students in a beautiful card-based layout
- **Search & Filter**: Real-time search by name/email and filter by department
- **Add Students**: Form validation with instant UI updates
- **Delete Students**: Remove student records with a single click
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### UI/UX Features
- **3D Animated Background**: Canvas-based floating shapes on the landing page
- **Light/Dark Mode**: Toggle between themes with persistent preference storage
- **Modern Design**: Clean interface with blue-purple gradients and smooth transitions
- **Accessible Navigation**: Intuitive header with mobile menu support
- **Professional Cards**: Student information displayed in elegant, interactive cards

## Technologies Used

- **React 18** - Modern UI library with functional components and hooks
- **TypeScript** - Type-safe JavaScript for better developer experience
- **Vite** - Lightning-fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for responsive design
- **Lucide React** - Beautiful, consistent icon library
- **Canvas API** - Custom 3D animation rendering

## Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Navigation header with mobile menu
│   ├── Footer.tsx              # Copyright footer
│   ├── ThemeToggle.tsx         # Light/dark mode switcher
│   ├── ThreeBackground.tsx     # 3D animated canvas background
│   ├── StudentList.tsx         # Student cards grid display
│   ├── SearchBar.tsx           # Search input and department filter
│   └── AddStudentForm.tsx      # Form with validation
├── pages/
│   ├── LandingPage.tsx         # Home page with hero section
│   ├── StudentsPage.tsx        # Student directory page
│   └── AboutPage.tsx           # Project information page
├── data/
│   └── students.json           # Mock student data
├── App.tsx                     # Main app component with routing
├── main.tsx                    # Application entry point
└── index.css                   # Global styles and Tailwind imports
```

## Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The application will open automatically

## Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with hot module replacement.

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist/` folder.

### Preview
```bash
npm run preview
```
Preview the production build locally.

### Type Check
```bash
npm run typecheck
```
Run TypeScript compiler to check for type errors.

### Lint
```bash
npm run lint
```
Run ESLint to check code quality.

## Usage Guide

### Viewing Students
1. Click "Students" in the navigation menu
2. Browse student cards with detailed information
3. Use the search bar to find specific students
4. Filter by department using the dropdown

### Adding a Student
1. Navigate to "Add Student" page
2. Fill in all required fields:
   - Full Name
   - Department
   - Year (1st-4th)
   - Email
   - Phone (10 digits)
3. Click "Add Student" button
4. You'll be redirected to the Students page with the new entry

### Deleting a Student
1. Go to the Students page
2. Click the trash icon on any student card
3. The student will be removed from the list

### Theme Toggle
- Click the sun/moon icon in the header
- Theme preference is saved in localStorage
- Works across all pages

## Design Highlights

### Color Scheme
- **Light Mode**: Clean white backgrounds with blue-purple gradients
- **Dark Mode**: Dark gray backgrounds with vibrant accent colors
- **Gradients**: Blue (#2563EB) to Purple (#9333EA) for key elements

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Animations
- Smooth theme transitions (300ms)
- Hover effects on cards and buttons
- 3D floating shapes on landing page
- Scale transforms on interactive elements

## Mock Data

The application uses a JSON file (`src/data/students.json`) to simulate backend data:

```json
[
  {
    "id": 1,
    "name": "Arun Kumar",
    "department": "Computer Science",
    "year": "3rd Year",
    "email": "arun.cs@example.com",
    "phone": "9876543210"
  }
]
```

All CRUD operations update the React state only - no backend persistence.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features for future versions:
- Export student data to CSV/PDF
- Advanced filtering (by year, multiple departments)
- Student profile pages with more details
- Batch operations (import/export)
- Print-friendly student lists
- Search history and saved filters

## License

This project is created for educational purposes.

## Contributing

Feel free to fork this project and submit pull requests with improvements!

---

**Made with ❤️ for Education**
