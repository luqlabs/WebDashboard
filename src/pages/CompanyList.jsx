import React, { useContext, useEffect, useState } from 'react';
import { TitleContext } from '../App';
import { companies, recruiters, candidates, vacancies } from '../data/mock';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import {
  Search, Plus, Grid, List as ListIcon, ChevronLeft, ChevronRight,
  ExternalLink, X, Building2, Inbox
} from 'lucide-react';

const getOwner = (ownerId) => recruiters.find(r => r.id === ownerId);

const CompanyDetailDrawer = ({ company, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const owner = getOwner(company.ownerId);
  const companyVacancies = vacancies.filter(v => v.recruiterId === company.ownerId);
  const companyCandidates = candidates.slice(0, 4); // mock association

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 z-40 transition-opacity"
        onClick={onClose}
      />
      {/* Drawer */}
      <div className="fixed right-0 top-[56px] h-[calc(100%-56px)] w-[400px] bg-white shadow-2xl z-50 flex flex-col border-l border-[#E5E7EB] translate-x-0 transition-transform duration-300">
        {/* Header */}
        <div className="flex items-center gap-3 p-5 border-b border-[#E5E7EB]">
          <Avatar name={company.name} size={48} />
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-semibold text-[#111827] truncate">{company.name}</h2>
            <a href={`https://${company.website}`} target="_blank" rel="noreferrer" className="text-xs text-[#4361EE] hover:underline flex items-center gap-1">
              {company.website} <ExternalLink size={10} />
            </a>
          </div>
          <button onClick={onClose} className="text-[#6B7280] hover:text-[#111827] hover:bg-gray-100 rounded-lg p-1.5 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#E5E7EB] px-5">
          {['overview', 'vacancies', 'candidates'].map(tab => (
            <button 
              key={tab}
              className={`pb-3 mr-6 pt-3 text-sm font-medium border-b-2 transition-colors capitalize ${
                activeTab === tab ? 'border-[#4361EE] text-[#4361EE]' : 'border-transparent text-[#6B7280] hover:text-[#111827]'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#F8F9FF] rounded-xl p-4">
                  <p className="text-xs text-[#6B7280] mb-1">Active Vacancies</p>
                  <p className="text-2xl font-bold text-[#4361EE]">{company.activeVacancies}</p>
                </div>
                <div className="bg-[#F8F9FF] rounded-xl p-4">
                  <p className="text-xs text-[#6B7280] mb-1">Closed Vacancies</p>
                  <p className="text-2xl font-bold text-[#F59E0B]">{company.closedVacancies}</p>
                </div>
                <div className="bg-[#F8F9FF] rounded-xl p-4">
                  <p className="text-xs text-[#6B7280] mb-1">Pending</p>
                  <p className="text-2xl font-bold text-[#22C55E]">{company.pendingVacancies}</p>
                </div>
                <div className="bg-[#F8F9FF] rounded-xl p-4">
                  <p className="text-xs text-[#6B7280] mb-1">Cancelled</p>
                  <p className="text-2xl font-bold text-[#6B7280]">{company.cancelledJobs}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium text-sm text-[#111827]">Details</h4>
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex gap-3">
                    <span className="text-[#6B7280] w-20 flex-shrink-0">Address</span>
                    <span className="text-[#111827]">{company.address}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#6B7280] w-20 flex-shrink-0">Website</span>
                    <a href={`https://${company.website}`} target="_blank" rel="noreferrer" className="text-[#4361EE] hover:underline">{company.website}</a>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#6B7280] w-20 flex-shrink-0">Owner</span>
                    {owner ? (
                      <div className="flex items-center gap-2">
                        <Avatar name={owner.name} size={20} />
                        <span className="text-[#111827]">{owner.name}</span>
                      </div>
                    ) : <span className="text-[#9CA3AF]">—</span>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vacancies' && (
            <div className="space-y-2">
              {companyVacancies.length === 0 ? (
                <div className="py-12 text-center text-[#6B7280]">
                  <Inbox size={32} className="mx-auto mb-2 text-[#D1D5DB]" />
                  <p>No vacancies found</p>
                </div>
              ) : (
                companyVacancies.map(v => (
                  <div key={v.id} className="flex items-center justify-between py-3 border-b border-[#E5E7EB] last:border-0">
                    <div>
                      <p className="font-medium text-sm text-[#111827]">{v.title}</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">{v.daysOpen} days open</p>
                    </div>
                    <Badge variant={v.status === 'Open' ? 'success' : v.status === 'Draft' ? 'warning' : 'gray'}>
                      {v.status}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'candidates' && (
            <div className="space-y-2">
              {companyCandidates.map(c => (
                <div key={c.id} className="flex items-center gap-3 py-3 border-b border-[#E5E7EB] last:border-0">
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
        </div>
      </div>
    </>
  );
};

const CompanyList = () => {
  const { setTitle } = useContext(TitleContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => { setTitle('Companies List'); }, [setTitle]);

  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Filter Bar */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search company name"
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="w-[280px] h-9 pl-9 pr-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#4361EE] focus:ring-1 focus:ring-[#4361EE]"
          />
        </div>
        <div className="flex-1" />
        <button className="h-9 px-4 bg-[#4361EE] hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors">
          <Plus size={16} /> Add Company
        </button>
        <div className="flex bg-[#F3F4F6] p-1 rounded-lg">
          <button 
            className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-white shadow-sm text-[#4361EE]' : 'text-[#6B7280] hover:text-[#111827]'}`}
            onClick={() => setViewMode('list')}
          >
            <ListIcon size={16} />
          </button>
          <button 
            className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-white shadow-sm text-[#4361EE]' : 'text-[#6B7280] hover:text-[#111827]'}`}
            onClick={() => setViewMode('grid')}
          >
            <Grid size={16} />
          </button>
        </div>
      </div>

      {/* Stats Line */}
      <div className="flex items-center justify-between text-sm text-[#6B7280]">
        <span><span className="font-medium text-[#111827]">{filtered.length}</span> companies</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <span>10</span>
            <ChevronLeft size={14} className="rotate-90" />
            <span>items/page</span>
          </div>
          <div className="flex gap-1">
            <button 
              className="p-1 rounded border border-[#E5E7EB] hover:bg-gray-50 disabled:opacity-40"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
            >
              <ChevronLeft size={14} />
            </button>
            <button 
              className="p-1 rounded border border-[#E5E7EB] hover:bg-gray-50 disabled:opacity-40"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex-1 flex flex-col">
        <div className="overflow-auto flex-1">
          <table className="w-full text-sm">
            <thead className="bg-[#F8F9FF] sticky top-0 z-10">
              <tr className="text-left text-[#6B7280] border-b border-[#E5E7EB]">
                <th className="py-3 px-4 font-medium whitespace-nowrap">Company name</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">Address</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">Website</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">Active vacancies</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">Closed vacancies</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">Pending vacancies</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">Cancelled jobs</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">Owner</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan="8">
                    <div className="py-16 flex flex-col items-center justify-center text-[#6B7280]">
                      <Building2 size={48} className="mb-3 text-[#D1D5DB]" />
                      <p className="font-medium text-[#111827]">No companies found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map(company => {
                  const owner = getOwner(company.ownerId);
                  return (
                    <tr
                      key={company.id}
                      className="border-b border-[#E5E7EB] hover:bg-[#F8F9FF] cursor-pointer transition-colors"
                      onClick={() => setSelectedCompany(company)}
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={company.name} size={32} className="flex-shrink-0 rounded-md" />
                          <span className="font-medium text-[#111827] whitespace-nowrap">{company.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[#6B7280] max-w-[180px] truncate">{company.address}</td>
                      <td className="py-3 px-4">
                        <a href={`https://${company.website}`} target="_blank" rel="noreferrer" className="text-[#4361EE] hover:underline" onClick={e => e.stopPropagation()}>
                          {company.website}
                        </a>
                      </td>
                      <td className="py-3 px-4">
                        {company.activeVacancies > 0 
                          ? <span className="text-[#4361EE] font-medium">{company.activeVacancies}</span> 
                          : <span className="text-[#D1D5DB]">—</span>}
                      </td>
                      <td className="py-3 px-4">
                        {company.closedVacancies > 0 
                          ? <span className="text-[#F59E0B] font-medium">{company.closedVacancies}</span> 
                          : <span className="text-[#D1D5DB]">—</span>}
                      </td>
                      <td className="py-3 px-4">
                        {company.pendingVacancies > 0 
                          ? <span className="text-[#22C55E] font-medium">{company.pendingVacancies}</span> 
                          : <span className="text-[#D1D5DB]">—</span>}
                      </td>
                      <td className="py-3 px-4">
                        {company.cancelledJobs > 0 
                          ? <span className="text-[#111827] font-medium">{company.cancelledJobs}</span> 
                          : <span className="text-[#D1D5DB]">—</span>}
                      </td>
                      <td className="py-3 px-4">
                        {owner ? <Avatar name={owner.name} size={32} /> : <span className="text-[#D1D5DB]">—</span>}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer */}
      {selectedCompany && (
        <CompanyDetailDrawer company={selectedCompany} onClose={() => setSelectedCompany(null)} />
      )}
    </div>
  );
};

export default CompanyList;
