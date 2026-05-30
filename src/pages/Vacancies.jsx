import React, { useContext, useEffect, useState } from 'react';
import { TitleContext } from '../App';
import { vacancies, recruiters, candidates } from '../data/mock';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import {
  Search, Plus, ChevronDown, Eye, Edit2, X,
  MapPin, Briefcase, DollarSign, Users, Clock, Inbox
} from 'lucide-react';

const getRecruiter = (id) => recruiters.find(r => r.id === id);

const statusVariant = { Open: 'success', Closed: 'gray', Draft: 'warning' };

const VacancyDetailDrawer = ({ vacancy, onClose }) => {
  const [activeTab, setActiveTab] = useState('candidates');
  const recruiter = getRecruiter(vacancy.recruiterId);
  const relatedCandidates = candidates.slice(0, 5);

  const activityLog = [
    { icon: Plus, text: `Vacancy "${vacancy.title}" created`, time: '2022-09-01 · 09:00' },
    { icon: Users, text: 'Kirsi Paulina Kallio added as candidate', time: '2022-09-03 · 14:22' },
    { icon: Clock, text: 'Stage changed to Screening', time: '2022-09-05 · 10:15' },
    { icon: Users, text: 'Michael Scott added as candidate', time: '2022-09-07 · 16:40' },
    { icon: Edit2, text: 'Salary range updated', time: '2022-09-10 · 11:30' },
  ];

  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />
      <div className="fixed right-0 top-[56px] h-[calc(100%-56px)] w-[420px] bg-white shadow-2xl z-50 flex flex-col border-l border-[#E5E7EB]">
        {/* Header */}
        <div className="flex items-start gap-3 p-5 border-b border-[#E5E7EB]">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-base font-semibold text-[#111827]">{vacancy.title}</h2>
              <Badge variant={statusVariant[vacancy.status] || 'gray'}>{vacancy.status}</Badge>
            </div>
            <p className="text-xs text-[#6B7280]">{vacancy.department} · {vacancy.location}</p>
          </div>
          <button onClick={onClose} className="text-[#6B7280] hover:text-[#111827] hover:bg-gray-100 rounded-lg p-1.5">
            <X size={18} />
          </button>
        </div>

        {/* Info grid */}
        <div className="p-5 border-b border-[#E5E7EB]">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-[#6B7280]">
              <MapPin size={14} className="text-[#9CA3AF]" />
              <span>{vacancy.location}</span>
            </div>
            <div className="flex items-center gap-2 text-[#6B7280]">
              <Briefcase size={14} className="text-[#9CA3AF]" />
              <span>{vacancy.type}</span>
            </div>
            <div className="flex items-center gap-2 text-[#6B7280]">
              <DollarSign size={14} className="text-[#9CA3AF]" />
              <span>{vacancy.salaryRange}</span>
            </div>
            <div className="flex items-center gap-2 text-[#6B7280]">
              <Clock size={14} className="text-[#9CA3AF]" />
              <span>{vacancy.daysOpen} days open</span>
            </div>
          </div>

          <div className="mt-3 p-3 bg-[#F8F9FF] rounded-lg text-sm text-[#6B7280]">
            <p className="font-medium text-[#111827] mb-1">Job Description</p>
            <p className="text-xs leading-relaxed">We are looking for a talented professional to join our growing team. The ideal candidate will have strong communication skills, ability to work independently, and a passion for innovation. Responsibilities include collaborating with cross-functional teams and delivering high-quality results.</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#E5E7EB] px-5">
          {['candidates', 'activity'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`pb-3 mr-6 pt-3 text-sm font-medium border-b-2 capitalize transition-colors ${
                activeTab === tab ? 'border-[#4361EE] text-[#4361EE]' : 'border-transparent text-[#6B7280] hover:text-[#111827]'
              }`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'candidates' && (
            <div className="space-y-1">
              {relatedCandidates.map(c => (
                <div key={c.id} className="flex items-center gap-3 py-2.5 border-b border-[#E5E7EB] last:border-0">
                  <Avatar name={c.name} size={36} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-[#111827] truncate">{c.name}</p>
                    <p className="text-xs text-[#6B7280] truncate">{c.jobTitle}</p>
                  </div>
                  <Badge variant="info" size="sm">{c.stage}</Badge>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'activity' && (
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-[#E5E7EB]" />
              <div className="space-y-4">
                {activityLog.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex gap-3 pl-10 relative">
                      <div className="absolute left-2 w-5 h-5 rounded-full bg-[#EEF0FD] border-2 border-white flex items-center justify-center">
                        <Icon size={10} className="text-[#4361EE]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#111827]">{item.text}</p>
                        <p className="text-xs text-[#9CA3AF] mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const Vacancies = () => {
  const { setTitle } = useContext(TitleContext);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedVacancy, setSelectedVacancy] = useState(null);

  useEffect(() => { setTitle('Vacancies'); }, [setTitle]);

  const filtered = vacancies.filter(v => {
    const matchSearch = v.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || v.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalCount = vacancies.length;
  const openCount = vacancies.filter(v => v.status === 'Open').length;
  const closedCount = vacancies.filter(v => v.status === 'Closed').length;

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input type="text" placeholder="Search vacancy title" value={search} onChange={e => setSearch(e.target.value)}
            className="w-[260px] h-9 pl-9 pr-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#4361EE] focus:ring-1 focus:ring-[#4361EE]" />
        </div>
        <div className="relative">
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="h-9 pl-3 pr-8 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#111827] focus:outline-none focus:border-[#4361EE] appearance-none cursor-pointer">
            {['All', 'Open', 'Closed', 'Draft'].map(s => <option key={s}>{s}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none" />
        </div>
        <div className="flex-1" />
        <button className="h-9 px-4 bg-[#4361EE] hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors">
          <Plus size={16} /> Add Vacancy
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Vacancies', value: totalCount, color: '#111827' },
          { label: 'Open', value: openCount, color: '#22C55E' },
          { label: 'Closed', value: closedCount, color: '#6B7280' },
        ].map(stat => (
          <div key={stat.label} className="bg-white border border-[#E5E7EB] rounded-xl p-4">
            <p className="text-xs text-[#6B7280] mb-1">{stat.label}</p>
            <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex-1 flex flex-col">
        <div className="overflow-auto flex-1">
          <table className="w-full text-sm">
            <thead className="bg-[#F8F9FF] sticky top-0 z-10">
              <tr className="text-left text-[#6B7280] border-b border-[#E5E7EB]">
                {['Vacancy title', 'Department', 'Location', 'Status', 'Days open', 'Candidates', 'Recruiter', 'Actions'].map(h => (
                  <th key={h} className="py-3 px-4 font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="8">
                  <div className="py-16 flex flex-col items-center justify-center text-[#6B7280]">
                    <Inbox size={48} className="mb-3 text-[#D1D5DB]" />
                    <p className="font-medium text-[#111827]">No vacancies found</p>
                  </div>
                </td></tr>
              ) : (
                filtered.map(v => {
                  const recruiter = getRecruiter(v.recruiterId);
                  return (
                    <tr key={v.id} className="border-b border-[#E5E7EB] hover:bg-[#F8F9FF] group cursor-pointer transition-colors"
                      onClick={() => setSelectedVacancy(v)}>
                      <td className="py-3 px-4 font-medium text-[#111827] whitespace-nowrap">{v.title}</td>
                      <td className="py-3 px-4 text-[#6B7280]">{v.department}</td>
                      <td className="py-3 px-4 text-[#6B7280]">{v.location}</td>
                      <td className="py-3 px-4">
                        <Badge variant={statusVariant[v.status] || 'gray'}>{v.status}</Badge>
                      </td>
                      <td className="py-3 px-4 text-[#111827]">{v.daysOpen}</td>
                      <td className="py-3 px-4 text-[#4361EE] font-medium cursor-pointer hover:underline">{v.candidateCount}</td>
                      <td className="py-3 px-4">
                        {recruiter && (
                          <div className="flex items-center gap-2">
                            <Avatar name={recruiter.name} size={28} />
                            <span className="text-[#111827] whitespace-nowrap">{recruiter.name}</span>
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="text-[#6B7280] hover:text-[#4361EE]" onClick={e => { e.stopPropagation(); setSelectedVacancy(v); }}><Eye size={16} /></button>
                          <button className="text-[#6B7280] hover:text-[#4361EE]" onClick={e => e.stopPropagation()}><Edit2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedVacancy && <VacancyDetailDrawer vacancy={selectedVacancy} onClose={() => setSelectedVacancy(null)} />}
    </div>
  );
};

export default Vacancies;
