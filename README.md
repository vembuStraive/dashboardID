# ProjectHub - Project Management Dashboard

A modern, responsive project management dashboard built with React, featuring an intuitive UI for managing projects, tasks, and team collaboration.

## Features

- **Dashboard Overview**: Quick stats on active projects, team members, tasks, and schedule status
- **Project Management**: View all active projects with progress tracking, team assignments, and due dates
- **Task Management**: Personal task list with priority indicators and deadline tracking
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, professional design with smooth animations and transitions
- **Sidebar Navigation**: Quick access to projects and tools with collapsible sidebar

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx        # Navigation sidebar with projects
│   ├── Dashboard.jsx      # Main dashboard with stats and projects
│   ├── ProjectCard.jsx    # Individual project card component
│   └── TaskList.jsx       # Task list for the right sidebar
├── styles/
│   └── App.css           # All styling (variables, responsive design)
├── App.jsx               # Main app component
└── main.jsx              # React entry point

public/
└── index.html            # HTML entry point

package.json              # Project dependencies
vite.config.js           # Vite configuration
```

## Installation

1. Navigate to the project directory:
```bash
cd /Users/e402412/Desktop/plugins
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Technologies

- **React 18**: Modern UI library with hooks
- **Vite**: Fast build tool and dev server
- **Lucide React**: Beautiful icon library
- **CSS3**: Modern CSS with CSS variables for theming

## Component Overview

### Dashboard
- Stats overview with key metrics
- Active projects grid with progress indicators
- Task list sidebar with priority levels

### ProjectCard
- Project information and description
- Progress bar with percentage
- Team member count and due date
- Status badges

### TaskList
- Personal task items with checkboxes
- Priority indicators (color-coded)
- Project assignment
- Due date and assignee information

### Sidebar
- Quick navigation to projects
- Project list with color coding
- Quick links to key features
- Settings access

## Customization

### Colors
Edit CSS variables in `src/styles/App.css`:
```css
:root {
  --color-primary: #3B82F6;
  --color-primary-dark: #1E40AF;
  /* ... more variables ... */
}
```

### Adding Projects
Edit the projects array in `src/components/Dashboard.jsx` and `src/components/Sidebar.jsx`

### Adding Tasks
Modify the tasks array in `src/components/TaskList.jsx`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Future Enhancements

- Backend API integration
- Real-time notifications
- User authentication
- Dark mode toggle
- Advanced filtering and search
- Team collaboration features
- File uploads and attachments

## License

This project is open source and available under the MIT License.
