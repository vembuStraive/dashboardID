import React from 'react';
import { FolderOpen, Settings, BarChart3, Users, CheckSquare, Clock } from 'lucide-react';

export default function Sidebar({ open }) {
  const projects = [
    { id: 1, name: 'Website Redesign', color: '#3B82F6' },
    { id: 2, name: 'Mobile App', color: '#8B5CF6' },
    { id: 3, name: 'API Integration', color: '#EC4899' },
    { id: 4, name: 'Documentation', color: '#10B981' },
  ];

  const quickLinks = [
    { icon: BarChart3, label: 'Analytics' },
    { icon: Users, label: 'Team' },
    { icon: CheckSquare, label: 'My Tasks' },
    { icon: Clock, label: 'Timeline' },
  ];

  return (
    <aside className={`sidebar ${open ? 'open' : 'collapsed'}`}>
      <div className="sidebar-header">
        <FolderOpen size={20} />
        <h3>Projects</h3>
      </div>

      <nav className="projects-list">
        {projects.map(project => (
          <div key={project.id} className="project-item">
            <div className="project-color" style={{ backgroundColor: project.color }}></div>
            <span>{project.name}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-divider"></div>

      <nav className="quick-links">
        {quickLinks.map((link, idx) => {
          const Icon = link.icon;
          return (
            <a key={idx} href="#" className="quick-link">
              <Icon size={18} />
              <span>{link.label}</span>
            </a>
          );
        })}
      </nav>

      <button className="btn-secondary sidebar-footer">
        <Settings size={18} />
        <span>Settings</span>
      </button>
    </aside>
  );
}
