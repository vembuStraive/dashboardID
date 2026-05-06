import React from 'react';
import { Calendar, Users, AlertCircle, TrendingUp } from 'lucide-react';
import ProjectCard from './ProjectCard';
import TaskList from './TaskList';
import ExcelUploader from './ExcelUploader';

export default function Dashboard({ excelData, onDataLoaded }) {
  // Default data (fallback if no Excel loaded)
  const defaultProjects = [
    {
      id: 1,
      name: 'Website Redesign',
      description: 'Complete redesign of company website',
      progress: 65,
      members: 5,
      dueDate: '2024-06-15',
      status: 'in-progress',
      tasks: 12,
      completed: 8
    },
    {
      id: 2,
      name: 'Mobile App',
      description: 'Native iOS and Android app',
      progress: 40,
      members: 4,
      dueDate: '2024-07-30',
      status: 'in-progress',
      tasks: 25,
      completed: 10
    },
    {
      id: 3,
      name: 'API Integration',
      description: 'RESTful API with authentication',
      progress: 85,
      members: 3,
      dueDate: '2024-05-20',
      status: 'in-progress',
      tasks: 8,
      completed: 7
    },
  ];

  // Use Excel data if available, otherwise use defaults
  const projects = excelData?.projects 
    ? excelData.projects.map((p, idx) => ({
        id: idx + 1,
        name: p.Name,
        description: p.Description,
        progress: p.Progress,
        members: p.Members,
        dueDate: p.DueDate,
        status: p.Status,
        tasks: p.Tasks,
        completed: p.Completed
      }))
    : defaultProjects;

  // Calculate dynamic stats from actual data
  const calculateStats = () => {
    const activeProjectsCount = projects.filter(p => p.status === 'in-progress' || p.status === 'active').length;
    const totalMembers = projects.reduce((sum, p) => sum + (p.members || 0), 0);
    
    // Count tasks from Excel if available, otherwise from projects
    const tasksThisWeek = excelData?.tasks ? excelData.tasks.length : 
      projects.reduce((sum, p) => sum + (p.tasks || 0), 0);
    
    // Calculate on-schedule percentage
    const projectsWithDates = projects.filter(p => p.dueDate);
    const onScheduleCount = projects.filter(p => {
      if (p.progress >= 100) return true;
      if (!p.dueDate) return true;
      const today = new Date();
      const dueDate = new Date(p.dueDate);
      const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
      return daysUntilDue > 0 || p.progress >= 90;
    }).length;
    const onSchedulePercent = projectsWithDates.length > 0 
      ? Math.round((onScheduleCount / projects.length) * 100) 
      : 100;

    return {
      activeProjects: activeProjectsCount,
      teamMembers: totalMembers,
      tasksThisWeek: tasksThisWeek,
      onSchedule: `${onSchedulePercent}%`
    };
  };

  const calculatedStats = calculateStats();

  const stats = [
    { label: 'Active Projects', value: String(calculatedStats.activeProjects), icon: TrendingUp, color: '#6366F1' },
    { label: 'Team Members', value: String(calculatedStats.teamMembers), icon: Users, color: '#8B5CF6' },
    { label: 'Tasks This Week', value: String(calculatedStats.tasksThisWeek), icon: AlertCircle, color: '#EC4899' },
    { label: 'On Schedule', value: calculatedStats.onSchedule, icon: Calendar, color: '#10B981' },
  ];

  function getIconByName(iconName) {
    const icons = {
      TrendingUp,
      Users,
      AlertCircle,
      Calendar
    };
    return icons[iconName] || AlertCircle;
  }

  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="subtitle">Welcome back! Here's your project overview.</p>
      </div>

      <ExcelUploader onDataLoaded={onDataLoaded} />

      <section className="stats-grid">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="stat-card">
              <div className="stat-icon" style={{ color: stat.color }}>
                <Icon size={24} />
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </section>

      <div className="dashboard-layout">
        <section className="projects-section">
          <div className="section-header">
            <h2>Active Projects</h2>
            <a href="#" className="see-all">View All</a>
          </div>
          <div className="projects-grid">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <aside className="sidebar-right">
          <TaskList excelData={excelData} />
        </aside>
      </div>
    </main>
  );
}
