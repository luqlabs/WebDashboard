import React, { useState, useEffect, useRef } from 'react';
import { Menu, Search, Plus, Bell, User as UserIcon } from 'lucide-react';
import { notifications } from '../../data/mock';
import { Link } from 'react-router-dom';

const Topbar = ({ title }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(event.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="fixed top-0 right-0 left-[52px] h-[56px] bg-white border-b border-[#E5E7EB] z-40 flex items-center px-6">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button className="text-[#6B7280] hover:text-[#111827] transition-colors">
          <Menu size={20} />
        </button>
        <h1 className="text-[16px] font-semibold text-[#111827] m-0">{title || 'Loading...'}</h1>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input 
            type="text" 
            placeholder="Search by Candidates, Jobs, Companies" 
            className="w-[280px] h-9 pl-9 pr-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:bg-white focus:border-[#4361EE] focus:ring-1 focus:ring-[#4361EE] transition-all"
          />
        </div>

        {/* Add Button */}
        <button className="w-8 h-8 flex items-center justify-center rounded-full bg-[#4361EE] text-white hover:bg-blue-700 transition-colors">
          <Plus size={16} />
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button 
            className="relative flex items-center justify-center w-8 h-8 rounded-full text-[#6B7280] hover:bg-[#F3F4F6] transition-colors"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            )}
          </button>

          {/* Notification Panel */}
          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-[360px] bg-white border border-[#E5E7EB] rounded-xl shadow-xl overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E7EB]">
                <h3 className="font-semibold text-[#111827]">Notifications</h3>
                <button className="text-sm text-[#4361EE] hover:underline">Mark all read</button>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map(notif => (
                    <div 
                      key={notif.id} 
                      className={`flex gap-3 p-4 border-l-4 border-b border-b-[#E5E7EB] last:border-b-0 cursor-pointer hover:bg-gray-50 ${
                        !notif.read ? 'bg-[#F8F9FF]' : 'bg-white'
                      } ${
                        notif.type === 'new_candidate' ? 'border-l-[#4361EE]' :
                        notif.type === 'interview_scheduled' ? 'border-l-[#22C55E]' :
                        notif.type === 'urgent' ? 'border-l-[#EF4444]' : 'border-l-[#6B7280]'
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <p className="font-medium text-sm text-[#111827]">{notif.title}</p>
                          <span className="text-xs text-[#9CA3AF]">{notif.timestamp}</span>
                        </div>
                        <p className="text-sm text-[#6B7280] line-clamp-2">{notif.subtitle}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-[#6B7280]">
                    <Bell className="mx-auto mb-2 opacity-50" size={32} />
                    <p>No notifications yet</p>
                  </div>
                )}
              </div>
              <div className="p-3 border-t border-[#E5E7EB] text-center bg-gray-50">
                <button className="text-sm text-[#4361EE] font-medium hover:underline">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="relative" ref={profileRef}>
          <button 
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-100 to-blue-200 border border-blue-300 flex items-center justify-center hover:shadow-md transition-shadow"
            onClick={() => setShowProfile(!showProfile)}
          >
            <span className="text-xs font-bold text-blue-700">RK</span>
          </button>

          {/* Profile Menu */}
          {showProfile && (
            <div className="absolute right-0 top-full mt-2 w-[200px] bg-white border border-[#E5E7EB] rounded-xl shadow-xl z-50 overflow-hidden py-1">
              <div className="px-4 py-3 border-b border-[#E5E7EB] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-700">RK</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111827]">Ryan K.</p>
                  <p className="text-xs text-[#6B7280]">Admin</p>
                </div>
              </div>
              <div className="py-1">
                <Link to="/profile" className="block px-4 py-2 text-sm text-[#4361EE] hover:bg-[#F8F9FF] font-medium">My Profile</Link>
                <Link to="/settings" className="block px-4 py-2 text-sm text-[#111827] hover:bg-[#F8F9FF]">Settings</Link>
                <Link to="/help" className="block px-4 py-2 text-sm text-[#111827] hover:bg-[#F8F9FF]">Help</Link>
              </div>
              <div className="border-t border-[#E5E7EB] py-1">
                <button className="w-full text-left px-4 py-2 text-sm text-[#EF4444] hover:bg-red-50 font-medium">Log out</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
