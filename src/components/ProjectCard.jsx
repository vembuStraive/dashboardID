import React from 'react';
import { Users, Calendar, ChevronRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  const getStatusColor = (status) => {
    switch(status) {
      case 'in-progress': return '#3B82F6';
      case 'completed': return '#10B981';
      case 'on-hold': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  return (
    <div className="project-card">
      <div className="card-header">
        <div>
          <h3>{project.name}</h3>
          <p className="card-description">{project.description}</p>
        </div>
        <div className="status-badge" style={{ backgroundColor: getStatusColor(project.status) }}>
          {project.status.replace('-', ' ')}
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Progress</span>
          <span className="progress-percent">{project.progress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
        </div>
      </div>

      <div className="task-info">
        <span className="task-count">
          {project.completed}/{project.tasks} tasks completed
        </span>
      </div>

      <div className="card-footer">
        <div className="footer-item">
          <Users size={16} />
          <span>{project.members} members</span>
        </div>
        <div className="footer-item">
          <Calendar size={16} />
          <span>{new Date(project.dueDate).toLocaleDateString()}</span>
        </div>
        <button className="card-action">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
