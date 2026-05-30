import React, { useContext, useEffect, useState } from 'react';
import { TitleContext } from '../App';
import { candidates } from '../data/mock';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import { 
  Search, ChevronDown, List as ListIcon, LayoutGrid, Plus, 
  Edit2, Eye, ChevronLeft, ChevronRight, Inbox
} from 'lucide-react';

const SocialBadge = ({ platform, color }) => (
  <span className="inline-flex items-center justify-center w-5 h-5 rounded text-[9px] font-bold text-white" style={{ backgroundColor: color }}>
    {platform}
  </span>
);

const stages = ['All', 'Sourced', 'Applied', 'Sent to AM', 'Sent to Client', 'Screening', 'Phone interview', 'On-site Interview Round 1', 'On-site Interview', 'Hired'];

const CandidateList = () => {
  const { setTitle } = useContext(TitleContext);
  const [viewMode, setViewMode] = useState('list');
  const [activeTab, setActiveTab] = useState('All');
  
  useEffect(() => { setTitle('Candidate List'); }, [setTitle]);

  const filteredCandidates = activeTab === 'All' 
    ? candidates 
    : candidates.filter(c => c.stage === activeTab);

  const getStageCount = (stage) => {
    if (stage === 'All') return candidates.length;
    return candidates.filter(c => c.stage === stage).length;
  };

  const renderSocials = (links) => {
    if (!links) return null;
    const badges = [];
    if (links.facebook) badges.push(<SocialBadge key="fb" platform="f" color="#3b5998" />);
    if (links.twitter) badges.push(<SocialBadge key="tw" platform="𝕏" color="#000000" />);
    if (links.linkedin) badges.push(<SocialBadge key="li" platform="in" color="#0077b5" />);

    return (
      <div className="flex items-center gap-1">
        {badges.slice(0, 3)}
        {badges.length > 3 && <Badge size="sm" variant="gray">+{badges.length - 3}</Badge>}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Top Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input 
              type="text" 
              placeholder="Search candidate" 
              className="w-[240px] h-9 pl-9 pr-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#4361EE] focus:ring-1 focus:ring-[#4361EE]"
            />
          </div>
          <button className="h-9 px-3 bg-white border border-[#E5E7EB] rounded-lg text-sm flex items-center gap-2 text-[#111827] hover:bg-gray-50">
            Select Company <ChevronDown size={14} className="text-[#6B7280]" />
          </button>
          <button className="h-9 px-3 bg-white border border-[#E5E7EB] rounded-lg text-sm flex items-center gap-2 text-[#111827] hover:bg-gray-50">
            Select Job <ChevronDown size={14} className="text-[#6B7280]" />
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-[#F3F4F6] p-1 rounded-lg">
            <button 
              className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-white shadow-sm text-[#4361EE]' : 'text-[#6B7280] hover:text-[#111827]'}`}
              onClick={() => setViewMode('list')}
            >
              <ListIcon size={16} />
            </button>
            <button 
              className={`p-1.5 rounded-md ${viewMode === 'board' ? 'bg-white shadow-sm text-[#4361EE]' : 'text-[#6B7280] hover:text-[#111827]'}`}
              onClick={() => setViewMode('board')}
            >
              <LayoutGrid size={16} />
            </button>
          </div>
          <button className="h-9 px-4 bg-[#4361EE] hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors">
            <Plus size={16} /> Add Candidate
          </button>
        </div>
      </div>

      {/* Stage Tabs */}
      <div className="flex items-center gap-6 border-b border-[#E5E7EB] overflow-x-auto pb-px">
        {stages.map(stage => {
          const isActive = activeTab === stage;
          const count = getStageCount(stage);
          return (
            <button
              key={stage}
              className={`flex items-center gap-2 pb-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                isActive ? 'border-[#4361EE] text-[#4361EE]' : 'border-transparent text-[#6B7280] hover:text-[#111827] hover:border-[#D1D5DB]'
              }`}
              onClick={() => setActiveTab(stage)}
            >
              {stage}
              <Badge variant={isActive ? 'info' : 'gray'} size="sm" className={isActive ? 'bg-[#EEF0FD]' : ''}>{count}</Badge>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col min-h-[400px]">
        
        {/* List View */}
        {viewMode === 'list' && (
          <>
            <div className="flex-1 overflow-auto">
              {filteredCandidates.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-[#6B7280] py-12">
                  <Inbox size={48} className="mb-4 text-[#D1D5DB]" />
                  <p className="font-medium text-[#111827]">No candidates found</p>
                  <p className="text-sm">There are no candidates in this stage.</p>
                </div>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-[#F8F9FF] sticky top-0 z-10 shadow-sm">
                    <tr className="text-left text-[#6B7280] border-b border-[#E5E7EB]">
                      <th className="py-3 px-4 w-12 text-center"><input type="checkbox" className="rounded border-gray-300" /></th>
                      <th className="py-3 px-4 font-medium whitespace-nowrap">Candidate</th>
                      <th className="py-3 px-4 font-medium whitespace-nowrap">Email</th>
                      <th className="py-3 px-4 font-medium whitespace-nowrap">Phone</th>
                      <th className="py-3 px-4 font-medium whitespace-nowrap">Social</th>
                      <th className="py-3 px-4 font-medium whitespace-nowrap">City</th>
                      <th className="py-3 px-4 font-medium whitespace-nowrap">Company</th>
                      <th className="py-3 px-4 font-medium whitespace-nowrap">Job Title</th>
                      <th className="py-3 px-4 w-12"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCandidates.map(c => (
                      <tr key={c.id} className="border-b border-[#E5E7EB] hover:bg-[#F8F9FF] group transition-colors">
                        <td className="py-3 px-4 text-center"><input type="checkbox" className="rounded border-gray-300" /></td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <Avatar name={c.name} size={32} />
                            <span className="font-medium text-[#111827] whitespace-nowrap">{c.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#4361EE] hover:underline cursor-pointer">{c.email}</td>
                        <td className="py-3 px-4 text-[#111827] whitespace-nowrap">{c.phone}</td>
                        <td className="py-3 px-4">{renderSocials(c.socialLinks)}</td>
                        <td className="py-3 px-4 text-[#111827]">{c.city}</td>
                        <td className="py-3 px-4 text-[#111827]">{c.company}</td>
                        <td className="py-3 px-4 text-[#111827]">{c.jobTitle}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="text-[#6B7280] hover:text-[#4361EE]"><Eye size={16} /></button>
                            <button className="text-[#6B7280] hover:text-[#4361EE]"><Edit2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            
            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-3 border-t border-[#E5E7EB] bg-white text-sm text-[#6B7280] mt-auto">
              <div>1–{Math.min(10, filteredCandidates.length)} out of {filteredCandidates.length}</div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span>Items per page:</span>
                  <select className="border-none bg-transparent font-medium text-[#111827] focus:outline-none cursor-pointer">
                    <option>10</option>
                    <option>20</option>
                    <option>50</option>
                  </select>
                </div>
                <div className="flex gap-1">
                  <button className="p-1 rounded border border-[#E5E7EB] hover:bg-gray-50 disabled:opacity-50" disabled><ChevronLeft size={16} /></button>
                  <button className="p-1 rounded border border-[#E5E7EB] hover:bg-gray-50 disabled:opacity-50"><ChevronRight size={16} /></button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Board View */}
        {viewMode === 'board' && (
          <div className="flex-1 overflow-x-auto p-4 bg-[#F8F9FF]">
            <div className="flex gap-4 h-full min-w-max">
              {(activeTab === 'All' ? stages.slice(1) : [activeTab]).map(stage => {
                const stageCandidates = candidates.filter(c => c.stage === stage);
                return (
                  <div key={stage} className="w-[260px] flex flex-col gap-3">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium text-[#111827]">{stage}</h3>
                      <Badge variant="gray">{stageCandidates.length}</Badge>
                    </div>
                    
                    <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-1 pb-1">
                      {stageCandidates.map(c => (
                        <div key={c.id} className="bg-white p-4 rounded-xl border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow cursor-grab">
                          <div className="flex items-center gap-3 mb-3">
                            <Avatar name={c.name} size={36} />
                            <div className="overflow-hidden">
                              <p className="font-medium text-sm text-[#111827] truncate">{c.name}</p>
                              <div className="flex items-center gap-1.5 mt-1">
                                {renderSocials(c.socialLinks)}
                              </div>
                            </div>
                          </div>
                          <div className="text-xs text-[#6B7280] space-y-1">
                            <p className="truncate"><span className="text-[#111827]">{c.jobTitle}</span></p>
                            <p className="truncate">at <span className="text-[#111827]">{c.company}</span></p>
                          </div>
                        </div>
                      ))}
                      
                      <button className="w-full py-2.5 border-2 border-dashed border-[#D1D5DB] rounded-xl text-sm font-medium text-[#6B7280] hover:border-[#4361EE] hover:text-[#4361EE] hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                        <Plus size={16} /> Add Candidate
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CandidateList;
