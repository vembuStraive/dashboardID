import React from 'react';
import { Menu, Plus, Search, Bell, Settings, LogOut, Moon, Sun } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import './styles/App.css';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(
    localStorage.getItem('theme') === 'dark'
  );
  const [excelData, setExcelData] = React.useState(null);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    document.documentElement.classList.toggle('dark', newDarkMode);
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
  };

  const handleDataLoaded = (data) => {
    setExcelData(data);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-left">
          <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={24} />
          </button>
          <div className="logo">ProjectHub</div>
        </div>
        
        <div className="search-bar">
          <Search size={20} />
          <input type="text" placeholder="Search projects, tasks..." />
        </div>

        <div className="header-right">
          <button className="btn-primary">
            <Plus size={20} />
            <span>New Project</span>
          </button>
          <button className="icon-btn" onClick={toggleDarkMode} title={darkMode ? 'Light mode' : 'Dark mode'}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="icon-btn">
            <Bell size={20} />
          </button>
          <button className="icon-btn">
            <Settings size={20} />
          </button>
          <button className="icon-btn">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <div className="app-content">
        <Sidebar open={sidebarOpen} />
        <Dashboard excelData={excelData} onDataLoaded={handleDataLoaded} />
      </div>
    </div>
  );
}
