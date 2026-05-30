import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Asterisk, 
  BarChart2, 
  Zap, 
  User, 
  Briefcase, 
  Building2, 
  Calendar, 
  Mail, 
  Users,
  Settings,
  HelpCircle
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { icon: BarChart2, path: '/dashboard', title: 'Dashboard' },
    { icon: Zap, path: '/candidates', title: 'Candidates', badge: true },
    { icon: Briefcase, path: '/vacancies', title: 'Vacancies' },
    { icon: Building2, path: '/companies', title: 'Companies' },
    { icon: Calendar, path: '/calendar', title: 'Calendar' },
    { icon: Mail, path: '/messenger', title: 'Messenger', unread: 2 },
    { icon: Users, path: '/teams', title: 'Teams (Coming Soon)' }
  ];

  const bottomItems = [
    { icon: Settings, path: '/settings', title: 'Settings' },
    { icon: HelpCircle, path: '/help', title: 'Help' }
  ];

  const NavItem = ({ item }) => {
    const isActive = location.pathname === item.path || 
      (item.path !== '/' && location.pathname.startsWith(item.path + '/'));
    const Icon = item.icon;

    return (
      <NavLink 
        to={item.path} 
        title={item.title}
        className={`relative flex items-center justify-center w-10 h-10 mb-2 mx-auto rounded-lg transition-colors ${
          isActive 
            ? 'bg-[#EEF0FD] text-[#4361EE]' 
            : 'text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#4361EE]'
        }`}
      >
        <Icon size={20} />
        
        {/* Badges */}
        {item.badge && (
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        )}
        {item.unread && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 text-[9px] font-bold text-white bg-red-500 rounded-full border-2 border-white">
            {item.unread}
          </span>
        )}
      </NavLink>
    );
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-[52px] bg-white border-r border-[#E5E7EB] flex flex-col items-center py-4 z-50">
      {/* Logo */}
      <div className="mb-6 flex justify-center w-full cursor-pointer" title="Corecruiter">
        <Asterisk size={28} className="text-[#4361EE]" />
      </div>

      {/* Main Nav */}
      <nav className="flex flex-col w-full">
        {navItems.map((item, idx) => (
          <NavItem key={idx} item={item} />
        ))}
      </nav>

      {/* Bottom Nav */}
      <nav className="flex flex-col w-full mt-auto">
        {bottomItems.map((item, idx) => (
          <NavItem key={idx} item={item} />
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
