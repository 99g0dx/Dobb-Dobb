import { BarChart3, Moon, Sun, Settings, ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: any) => void;
  userRole: 'admin' | 'client' | 'read-only';
}

export function Header({ currentView, onNavigate, userRole }: HeaderProps) {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getRoleBadgeColor = () => {
    switch (userRole) {
      case 'admin': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'client': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'read-only': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'graph', label: 'Page Graph' },
    { id: 'spotlight', label: 'Creator Spotlight' },
    { id: 'signals', label: 'Signal Intelligence' },
    { id: 'markets', label: 'Market Intelligence' },
  ];

  const handleNavClick = (view: any) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
              <h1 className="text-base sm:text-xl font-semibold tracking-tight">Momentum Engine</h1>
            </div>
            <span className="hidden sm:inline text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
              AI Music Growth Intelligence
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm transition-colors ${
                  currentView === item.id 
                    ? 'text-blue-400' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
            {userRole === 'admin' && (
              <button
                onClick={() => onNavigate('admin')}
                className={`text-sm transition-colors ${
                  currentView === 'admin' 
                    ? 'text-blue-400' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Settings className="w-4 h-4" />
              </button>
            )}
            
            <div className="flex items-center gap-2 pl-4 border-l border-slate-700">
              <span className={`text-xs px-2 py-1 rounded border capitalize ${getRoleBadgeColor()}`}>
                {userRole}
              </span>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
              >
                {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <span className={`text-xs px-2 py-1 rounded border capitalize ${getRoleBadgeColor()}`}>
              {userRole}
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-500/10 text-blue-400'
                    : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            {userRole === 'admin' && (
              <button
                onClick={() => handleNavClick('admin')}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-colors ${
                  currentView === 'admin'
                    ? 'bg-blue-500/10 text-blue-400'
                    : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                Admin Controls
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}