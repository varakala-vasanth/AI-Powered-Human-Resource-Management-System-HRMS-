import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase, Calendar, Award, BookOpen, BarChart3, Bot } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

import Dashboard from './pages/Dashboard';
import Directory from './pages/Directory';
import ATS from './pages/ATS';
import Leave from './pages/Leave';
import Performance from './pages/Performance';
import Onboarding from './pages/Onboarding';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Directory', path: '/directory', icon: <Users size={20} /> },
    { name: 'Recruitment', path: '/ats', icon: <Briefcase size={20} /> },
    { name: 'Leave & Time', path: '/leave', icon: <Calendar size={20} /> },
    { name: 'Performance', path: '/performance', icon: <Award size={20} /> },
    { name: 'Onboarding', path: '/onboarding', icon: <BookOpen size={20} /> },
  ];

  return (
    <Router>
      <div className="flex h-screen bg-background text-foreground font-sans">
        {/* Sidebar */}
        <aside className={clsx("bg-card text-card-foreground border-r border-border transition-all duration-300", isSidebarOpen ? 'w-64' : 'w-20')}>
          <div className="h-16 flex items-center justify-between px-4 border-b border-border">
             {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-primary flex items-center"><Bot className="mr-2 text-blue-500"/> HRMS<span className="text-blue-500">.ai</span></span>}
             <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-muted rounded-md text-muted-foreground">
                <BarChart3 size={20} className="transform rotate-90" />
             </button>
          </div>
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors text-muted-foreground font-medium">
                {item.icon}
                {isSidebarOpen && <span>{item.name}</span>}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-muted/20">
          <header className="h-16 bg-card border-b border-border flex items-center justify-between px-8 shadow-sm">
             <h2 className="text-lg font-semibold text-foreground">Overview</h2>
             <div className="flex items-center space-x-4">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">HR</div>
             </div>
          </header>
          <div className="p-6 h-[calc(100vh-4rem)]">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/directory" element={<Directory />} />
              <Route path="/ats" element={<ATS />} />
              <Route path="/leave" element={<Leave />} />
              <Route path="/performance" element={<Performance />} />
              <Route path="/onboarding" element={<Onboarding />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
