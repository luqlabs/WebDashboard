import React, { useContext, useEffect, useState } from 'react';
import { TitleContext } from '../App';
import { dashboardStats, recruiters } from '../data/mock';
import StatCard from '../components/ui/StatCard';
import ProgressCircle from '../components/ui/ProgressCircle';
import ProgressBar from '../components/ui/ProgressBar';
import Avatar from '../components/ui/Avatar';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer
} from 'recharts';
import { Calendar, Filter, ChevronDown, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';

const funnelColors = ['#BFDBFE','#93C5FD','#60A5FA','#3B82F6','#2563EB','#1D4ED8','#1E40AF','#1E3A8A','#172554'];

const Dashboard = () => {
  const { setTitle } = useContext(TitleContext);
  
  useEffect(() => { 
    setTitle('Dashboard'); 
  }, [setTitle]);

  return (
    <div className="space-y-5">
      {/* SECTION 1: Filters bar */}
      <div className="flex items-center gap-3 mb-2">
        <button className="border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm flex items-center gap-2 text-[#6B7280] hover:bg-gray-50 bg-white">
          <Calendar size={14} /> September, 2022 <ChevronDown size={14} />
        </button>
        <button className="border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm flex items-center gap-2 text-[#6B7280] hover:bg-gray-50 bg-white">
          <Filter size={14} /> Filter: All Companies <ChevronDown size={14} />
        </button>
      </div>

      {/* SECTION 2: Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-2 md:pb-0">
        <StatCard 
          label="Total responses" 
          value="2 436" 
          delta={`${dashboardStats.totalResponsesDelta}%`} 
          deltaType="up" 
          subtitle="of candidates for the period" 
        />
        <StatCard 
          label="Responses today" 
          value={dashboardStats.responsesToday} 
          delta={`${Math.abs(dashboardStats.responsesTodayDelta)}%`} 
          deltaType="down" 
          subtitle="candidates left a response" 
        />
        <StatCard 
          label="Total vacancies" 
          value={dashboardStats.totalVacancies} 
          delta={`${Math.abs(dashboardStats.totalVacanciesDelta)}%`} 
          deltaType="down" 
          subtitle="active and closed vacancies" 
        />
        <StatCard 
          label="Closed vacancies" 
          value={dashboardStats.closedVacancies} 
          progressValue={dashboardStats.closedVacancies} 
          progressOf={dashboardStats.totalVacanciesForClosed} 
          progressColor="blue" 
        />
        <StatCard 
          label="Recruitment plan" 
          value={`${dashboardStats.recruitmentPlan} from ${dashboardStats.recruitmentPlanTotal}`} 
          progressValue={dashboardStats.recruitmentPlan} 
          progressOf={dashboardStats.recruitmentPlanTotal} 
          progressColor="amber" 
        />
      </div>

      {/* SECTION 3: Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Left */}
        <div className="md:col-span-2 bg-white border border-[#E5E7EB] rounded-xl p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-sm text-[#111827]">Candidate statistics</h3>
            <div className="flex items-center gap-4 text-xs text-[#6B7280]">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#93C5FD]"></span> Received responses</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#4361EE]"></span> Candidates hired</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dashboardStats.candidateStats} barSize={6} barGap={2} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9CA3AF' }} tickLine={false} axisLine={false} tickFormatter={(val, i) => i % 2 === 0 ? dashboardStats.candidateStats[i].day : ''} />
              <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{fill: '#F8F9FF'}} />
              <Bar dataKey="received" fill="#93C5FD" radius={[2,2,0,0]} name="Received responses" />
              <Bar dataKey="hired" fill="#4361EE" radius={[2,2,0,0]} name="Candidates hired" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Right */}
        <div className="md:col-span-1 bg-white border border-[#E5E7EB] rounded-xl p-4">
          <h3 className="font-medium text-sm text-[#111827] mb-4">Candidate Source</h3>
          <div className="flex items-center gap-4 h-[180px]">
            <div className="relative w-[140px] h-[140px] flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dashboardStats.candidateSources}
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {dashboardStats.candidateSources.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-bold text-[#111827]">1 340</span>
              </div>
            </div>
            
            <div className="flex-1 flex flex-col gap-2">
              {dashboardStats.candidateSources.map((source, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: source.color }}></span>
                    <span className="text-xs text-[#111827]">{source.name}</span>
                  </div>
                  <span className="text-xs text-[#6B7280]">{source.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: Two tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-4">
          <h3 className="text-sm font-medium mb-3 text-[#111827]">Recruiters rating</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-[#6B7280] border-b border-[#E5E7EB]">
                  <th className="text-left pb-2 font-normal whitespace-nowrap">Recruiter</th>
                  <th className="text-left pb-2 font-normal whitespace-nowrap">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-[#111827]">Active vacancies <ArrowUpDown size={12} /></div>
                  </th>
                  <th className="text-left pb-2 font-normal whitespace-nowrap">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-[#111827]">Number of responses <ArrowUpDown size={12} /></div>
                  </th>
                  <th className="text-left pb-2 font-normal whitespace-nowrap">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-[#111827]">Employees hired <ArrowUpDown size={12} /></div>
                  </th>
                  <th className="text-center pb-2 font-normal"></th>
                </tr>
              </thead>
              <tbody>
                {recruiters.map(r => (
                  <tr key={r.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8F9FF] transition-colors">
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <Avatar name={r.name} size={28} />
                        <span className="text-[#111827] font-medium whitespace-nowrap">{r.name}</span>
                      </div>
                    </td>
                    <td className="py-2.5 text-[#111827]">{r.activeVacancies}</td>
                    <td className="py-2.5 text-[#111827]">
                      {r.responses} 
                      {r.responseDelta !== 0 && (
                        <span className={`text-xs ml-1 ${r.responseDelta > 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>
                          {r.responseDelta > 0 ? '+' : ''}{r.responseDelta}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 text-[#111827]">{r.hired} of {r.hiredTotal}</td>
                    <td className="py-2.5 text-right">
                      <ProgressCircle value={Math.round((r.hired/r.hiredTotal)*100)} size={32} className="ml-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-4">
          <h3 className="text-sm font-medium mb-3 text-[#111827]">Average vacancy closing time</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 mt-4">
            {recruiters.map(r => (
              <div key={r.id} className="flex items-center gap-2">
                <Avatar name={r.name} size={32} />
                <span className="text-sm text-[#111827] font-medium truncate flex-1">{r.name}</span>
                <span className={`font-semibold ${r.closingDays <= 7 ? 'text-[#4361EE]' : r.closingDays <= 14 ? 'text-[#F59E0B]' : 'text-[#EF4444]'}`}>
                  {r.closingDays}
                </span>
                <span className="text-xs text-[#9CA3AF]">days</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 5: Two more tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-medium text-[#111827]">Vacancy closing time</h3>
            <div className="flex items-center gap-2 text-xs text-[#6B7280]">
              <span>1–9 of 24</span>
              <div className="flex gap-1">
                <button className="p-0.5 rounded border border-[#E5E7EB] hover:bg-gray-50"><ChevronLeft size={14} /></button>
                <button className="p-0.5 rounded border border-[#E5E7EB] hover:bg-gray-50"><ChevronRight size={14} /></button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-[#6B7280] border-b border-[#E5E7EB]">
                  <th className="text-left pb-2 font-normal">Vacancy</th>
                  <th className="text-left pb-2 font-normal">Days before deadline</th>
                  <th className="text-left pb-2 font-normal">Active days</th>
                  <th className="text-left pb-2 font-normal">Open positions</th>
                </tr>
              </thead>
              <tbody>
                {dashboardStats.vacancyClosingTime.map((v, idx) => (
                  <tr key={idx} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8F9FF] transition-colors">
                    <td className="py-2.5 text-[#111827] font-medium whitespace-nowrap">{v.title}</td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <span className={`w-5 text-right ${v.daysBefore <= 0 ? 'text-[#EF4444] font-medium' : 'text-[#111827]'}`}>{v.daysBefore}</span>
                        {v.daysBefore > 0 && (
                          <div className="w-16 h-1.5 rounded-full bg-[#E5E7EB] overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${v.daysBefore <= 3 ? 'bg-[#EF4444]' : v.daysBefore <= 7 ? 'bg-[#F59E0B]' : 'bg-[#22C55E]'}`} 
                              style={{ width: `${Math.min(100, (v.daysBefore/15)*100)}%` }}
                            ></div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-2.5 text-[#111827]">{v.activeDays}</td>
                    <td className="py-2.5 text-[#111827]">{v.openPositions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-medium text-[#111827]">Candidate Funnel</h3>
            <div className="flex items-center gap-2 text-xs text-[#6B7280]">
              <span>1–9 of 12</span>
              <div className="flex gap-1">
                <button className="p-0.5 rounded border border-[#E5E7EB] hover:bg-gray-50"><ChevronLeft size={14} /></button>
                <button className="p-0.5 rounded border border-[#E5E7EB] hover:bg-gray-50"><ChevronRight size={14} /></button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-[#6B7280] border-b border-[#E5E7EB]">
                  <th className="text-left pb-2 font-normal">Status</th>
                  <th className="text-left pb-2 font-normal">Candidates</th>
                  <th className="text-left pb-2 font-normal">% of the total</th>
                  <th className="text-left pb-2 font-normal">Average time in the status, hrs</th>
                </tr>
              </thead>
              <tbody>
                {dashboardStats.candidateFunnel.map((f, idx) => (
                  <tr key={idx} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8F9FF] transition-colors">
                    <td className="py-2.5 text-[#111827] font-medium whitespace-nowrap">{f.stage}</td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-8 text-[#111827]">{f.count}</span>
                        <div className="w-24 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full" 
                            style={{ 
                              width: `${parseFloat(f.percentage)}%`,
                              backgroundColor: funnelColors[Math.min(idx, funnelColors.length - 1)] 
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 text-[#111827]">{f.percentage}</td>
                    <td className="py-2.5 text-[#111827]">{f.avgHours} h</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
