import React from 'react';
import { Upload, Download, FileSpreadsheet } from 'lucide-react';
import * as XLSX from 'xlsx';

export default function ExcelUploader({ onDataLoaded }) {
  const [fileName, setFileName] = React.useState('');
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target.result;
        const workbook = XLSX.read(data, { type: 'binary' });

        // Parse Projects sheet
        const projectsSheet = workbook.Sheets['Projects'];
        const projects = XLSX.utils.sheet_to_json(projectsSheet);

        // Parse Tasks sheet
        const tasksSheet = workbook.Sheets['Tasks'];
        const tasks = XLSX.utils.sheet_to_json(tasksSheet);

        onDataLoaded({ projects, tasks });
        setIsProcessing(false);
      } catch (error) {
        console.error('Error parsing Excel file:', error);
        alert('Error reading Excel file. Please check the format.');
        setIsProcessing(false);
      }
    };

    reader.readAsBinaryString(file);
  };

  const downloadTemplate = () => {
    // Create a new workbook
    const wb = XLSX.utils.book_new();

    // Projects sheet
    const projectsData = [
      {
        Name: 'Website Redesign',
        Description: 'Complete redesign of company website',
        Progress: 65,
        Members: 5,
        DueDate: '2024-06-15',
        Status: 'in-progress',
        Tasks: 12,
        Completed: 8
      },
      {
        Name: 'Mobile App',
        Description: 'Native iOS and Android app',
        Progress: 40,
        Members: 4,
        DueDate: '2024-07-30',
        Status: 'in-progress',
        Tasks: 25,
        Completed: 10
      },
      {
        Name: 'API Integration',
        Description: 'RESTful API with authentication',
        Progress: 85,
        Members: 3,
        DueDate: '2024-05-20',
        Status: 'in-progress',
        Tasks: 8,
        Completed: 7
      }
    ];
    const projectsWS = XLSX.utils.json_to_sheet(projectsData);
    XLSX.utils.book_append_sheet(wb, projectsWS, 'Projects');

    // Tasks sheet
    const tasksData = [
      {
        Title: 'Design homepage mockup',
        Project: 'Website Redesign',
        Priority: 'high',
        DueDate: 'Today',
        Assigned: 'Sarah'
      },
      {
        Title: 'Review API documentation',
        Project: 'API Integration',
        Priority: 'medium',
        DueDate: 'Tomorrow',
        Assigned: 'John'
      },
      {
        Title: 'Test user authentication',
        Project: 'Mobile App',
        Priority: 'high',
        DueDate: 'May 5',
        Assigned: 'You'
      },
      {
        Title: 'Update database schema',
        Project: 'API Integration',
        Priority: 'medium',
        DueDate: 'May 8',
        Assigned: 'Mike'
      },
      {
        Title: 'Implement payment gateway',
        Project: 'Website Redesign',
        Priority: 'low',
        DueDate: 'May 15',
        Assigned: 'Emma'
      }
    ];
    const tasksWS = XLSX.utils.json_to_sheet(tasksData);
    XLSX.utils.book_append_sheet(wb, tasksWS, 'Tasks');

    // Generate Excel file
    XLSX.writeFile(wb, 'ProjectHub_Template.xlsx');
  };

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '1rem',
      padding: '1rem',
      backgroundColor: 'var(--color-surface)',
      borderRadius: 'var(--radius-2xl)',
      boxShadow: 'var(--shadow-xl)',
      marginBottom: '1.5rem',
      transition: 'background-color 0.2s'
    }}>
      <FileSpreadsheet size={24} color="var(--color-primary)" />
      
      <div style={{ flex: 1 }}>
        <label 
          htmlFor="excel-upload" 
          className="btn-primary"
          style={{ cursor: 'pointer', display: 'inline-flex' }}
        >
          <Upload size={18} />
          <span>{isProcessing ? 'Processing...' : 'Upload Excel'}</span>
        </label>
        <input
          id="excel-upload"
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
        {fileName && (
          <span style={{ 
            marginLeft: '1rem', 
            fontSize: '0.875rem', 
            color: 'var(--color-text-light)' 
          }}>
            {fileName}
          </span>
        )}
      </div>

      <button 
        className="btn-secondary"
        onClick={downloadTemplate}
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        <Download size={18} />
        <span>Download Template</span>
      </button>
    </div>
  );
}
