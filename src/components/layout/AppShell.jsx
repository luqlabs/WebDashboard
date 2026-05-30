import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { TitleContext } from '../../App';

const AppShell = () => {
  const { title } = React.useContext(TitleContext);
  const location = useLocation();
  const isMessenger = location.pathname === '/messenger';

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F8F9FF] text-[#111827]">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden ml-[52px]">
        <Topbar title={title} />
        {/* Main Content Area */}
        <main className={`flex-1 overflow-y-auto mt-[56px] ${isMessenger ? '' : 'p-6'}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppShell;
