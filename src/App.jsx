import React, { createContext, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Dashboard from './pages/Dashboard';
import CandidateList from './pages/CandidateList';
import CompanyList from './pages/CompanyList';
import Vacancies from './pages/Vacancies';
import Messenger from './pages/Messenger';
import Calendar from './pages/Calendar';
import MyProfile from './pages/MyProfile';

// Context
export const TitleContext = createContext({ title: '', setTitle: () => {} });

const Settings = () => {
  const { setTitle } = React.useContext(TitleContext);
  useEffect(() => { setTitle('Settings'); }, [setTitle]);
  return (
    <div className="flex h-full items-center justify-center text-[#6B7280]">
      Settings — coming soon
    </div>
  );
};

const Help = () => {
  const { setTitle } = React.useContext(TitleContext);
  useEffect(() => { setTitle('Help'); }, [setTitle]);
  return (
    <div className="flex h-full items-center justify-center text-[#6B7280]">
      Help — coming soon
    </div>
  );
};

const NotFound = () => (
  <div className="flex flex-col h-screen items-center justify-center text-[#6B7280] gap-4">
    <h1 className="text-2xl font-bold text-[#111827]">Page not found</h1>
    <button onClick={() => window.history.back()} className="text-[#4361EE] hover:underline font-medium">
      Go Back
    </button>
  </div>
);

function App() {
  const [title, setTitle] = useState('');

  return (
    <TitleContext.Provider value={{ title, setTitle }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/candidates" element={<CandidateList />} />
            <Route path="/companies" element={<CompanyList />} />
            <Route path="/vacancies" element={<Vacancies />} />
            <Route path="/messenger" element={<Messenger />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/profile" element={<MyProfile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TitleContext.Provider>
  );
}

export default App;
