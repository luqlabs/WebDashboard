import React, { useContext, useEffect, useState } from 'react';
import { TitleContext } from '../App';
import { calendarEvents, recruiters } from '../data/mock';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import {
  Search, Filter, ChevronLeft, ChevronRight, Plus,
  Clock, MapPin, Users, Edit2, Trash2, X
} from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const typeVariant = { meeting: 'success', interview: 'danger', review: 'info' };
const typeColor = { meeting: '#22C55E', interview: '#EF4444', review: '#4361EE' };

const getRecruiter = (id) => recruiters.find(r => r.id === id);

const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year, month) => {
  let d = new Date(year, month, 1).getDay();
  return d === 0 ? 6 : d - 1; // Monday = 0
};
const pad = (n) => String(n).padStart(2, '0');

const EventModal = ({ event, onClose }) => {
  const participants = (event.participants || []).map(getRecruiter).filter(Boolean);
  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl w-[400px] pointer-events-auto">
          <div className="flex items-start justify-between p-5 border-b border-[#E5E7EB]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="font-semibold text-[#111827]">{event.title}</h2>
                <Badge variant={typeVariant[event.type] || 'gray'}>{event.type}</Badge>
              </div>
              <p className="text-sm text-[#6B7280]">{event.date}</p>
            </div>
            <button onClick={onClose} className="text-[#6B7280] hover:text-[#111827] hover:bg-gray-100 rounded-lg p-1.5">
              <X size={18} />
            </button>
          </div>
          <div className="p-5 space-y-3 text-sm">
            <div className="flex items-center gap-3 text-[#6B7280]">
              <Clock size={14} className="text-[#9CA3AF]" />
              <span>{event.startTime} – {event.endTime}</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <MapPin size={14} className="text-[#9CA3AF]" />
              <span>{event.location}</span>
            </div>
            {participants.length > 0 && (
              <div className="flex items-start gap-3 text-[#6B7280]">
                <Users size={14} className="text-[#9CA3AF] mt-0.5" />
                <div className="flex flex-wrap gap-2">
                  {participants.map(p => (
                    <div key={p.id} className="flex items-center gap-1.5">
                      <Avatar name={p.name} size={20} />
                      <span>{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {event.notes && (
              <textarea readOnly value={event.notes}
                className="w-full p-3 bg-[#F8F9FF] border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280] resize-none h-20" />
            )}
          </div>
          <div className="flex justify-end gap-2 px-5 pb-5">
            <button onClick={onClose} className="px-4 py-2 border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280] hover:bg-gray-50">Close</button>
            <button className="px-4 py-2 bg-[#4361EE] hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Edit</button>
          </div>
        </div>
      </div>
    </>
  );
};

const Calendar = () => {
  const { setTitle } = useContext(TitleContext);
  const [viewMode, setViewMode] = useState('calendar');
  const [currentYear, setCurrentYear] = useState(2022);
  const [currentMonth, setCurrentMonth] = useState(8); // September = 8
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => { setTitle('Meeting List'); }, [setTitle]);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const eventsForDate = (dateStr) => calendarEvents.filter(e => e.date === dateStr);
  const today = `${currentYear}-${pad(currentMonth + 1)}-${pad(new Date().getDate())}`;

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  // Build 6-row grid
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const filteredEvents = calendarEvents.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input type="text" placeholder="Search meeting name" value={search} onChange={e => setSearch(e.target.value)}
            className="w-[200px] h-9 pl-9 pr-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#4361EE]" />
        </div>
        <button className="h-9 px-3 bg-white border border-[#E5E7EB] rounded-lg text-sm flex items-center gap-2 text-[#6B7280] hover:bg-gray-50">
          <Filter size={14} /> Filter
        </button>
        <div className="flex items-center gap-2">
          <button onClick={prevMonth} className="p-1.5 rounded-lg border border-[#E5E7EB] hover:bg-gray-50 text-[#6B7280]"><ChevronLeft size={16} /></button>
          <span className="text-sm font-medium text-[#111827] min-w-[140px] text-center">{MONTHS[currentMonth]}, {currentYear}</span>
          <button onClick={nextMonth} className="p-1.5 rounded-lg border border-[#E5E7EB] hover:bg-gray-50 text-[#6B7280]"><ChevronRight size={16} /></button>
        </div>
        <div className="flex-1" />
        <div className="flex rounded-lg overflow-hidden border border-[#E5E7EB]">
          {['list', 'calendar'].map(mode => (
            <button key={mode} onClick={() => setViewMode(mode)}
              className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${
                viewMode === mode ? 'bg-[#4361EE] text-white' : 'bg-white text-[#6B7280] hover:bg-gray-50'
              }`}>
              {mode}
            </button>
          ))}
        </div>
        <button className="h-9 px-4 bg-[#4361EE] hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors">
          <Plus size={16} /> Add
        </button>
      </div>

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex-1 flex flex-col">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-[#E5E7EB]">
            {DAYS.map(day => (
              <div key={day} className="py-3 px-3 text-xs font-semibold text-[#6B7280] text-center border-r border-[#E5E7EB] last:border-r-0">
                {day}
              </div>
            ))}
          </div>

          {/* Weeks */}
          <div className="flex-1 overflow-auto">
            {weeks.map((week, wi) => (
              <div key={wi} className="grid grid-cols-7 border-b border-[#E5E7EB] last:border-b-0" style={{ minHeight: '100px' }}>
                {week.map((day, di) => {
                  const dateStr = day ? `${currentYear}-${pad(currentMonth + 1)}-${pad(day)}` : null;
                  const dayEvents = dateStr ? eventsForDate(dateStr).filter(e => e.title.toLowerCase().includes(search.toLowerCase())) : [];
                  const isToday = dateStr === today;
                  return (
                    <div key={di} className="border-r border-[#E5E7EB] last:border-r-0 p-2 hover:bg-[#F8F9FF] transition-colors min-h-[100px]">
                      {day && (
                        <>
                          <div className="flex justify-end mb-1">
                            <span className={`text-xs font-medium w-5 h-5 flex items-center justify-center rounded-full ${
                              isToday ? 'bg-[#4361EE] text-white' : 'text-[#9CA3AF]'
                            }`}>
                              {day}
                            </span>
                          </div>
                          <div className="space-y-1">
                            {dayEvents.slice(0, 2).map(ev => (
                              <div key={ev.id} onClick={() => setSelectedEvent(ev)}
                                className="rounded-md px-1.5 py-0.5 text-[10px] cursor-pointer hover:opacity-80 transition-opacity flex items-center gap-1 border-l-2 bg-white shadow-sm"
                                style={{ borderLeftColor: typeColor[ev.type] || '#6B7280' }}>
                                <Clock size={8} className="text-[#9CA3AF] flex-shrink-0" />
                                <span className="truncate text-[#111827]">{ev.title}</span>
                                <span className="text-[#9CA3AF] whitespace-nowrap">{ev.startTime}</span>
                              </div>
                            ))}
                            {dayEvents.length > 2 && (
                              <button className="text-[10px] text-[#4361EE] font-medium hover:underline pl-1">
                                +{dayEvents.length - 2} more
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex-1 flex flex-col">
          <div className="overflow-auto flex-1">
            <table className="w-full text-sm">
              <thead className="bg-[#F8F9FF] sticky top-0 z-10">
                <tr className="text-left text-[#6B7280] border-b border-[#E5E7EB]">
                  {['Date', 'Time', 'Event Name', 'Type', 'Participants', 'Actions'].map(h => (
                    <th key={h} className="py-3 px-4 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map(ev => {
                  const parts = (ev.participants || []).map(getRecruiter).filter(Boolean);
                  return (
                    <tr key={ev.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8F9FF] transition-colors cursor-pointer"
                      onClick={() => setSelectedEvent(ev)}>
                      <td className="py-3 px-4 text-[#111827]">{ev.date}</td>
                      <td className="py-3 px-4 text-[#6B7280] whitespace-nowrap">{ev.startTime} – {ev.endTime}</td>
                      <td className="py-3 px-4 font-medium text-[#111827]">{ev.title}</td>
                      <td className="py-3 px-4">
                        <Badge variant={typeVariant[ev.type] || 'gray'} size="sm" className="capitalize">{ev.type}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex -space-x-2">
                          {parts.slice(0, 3).map(p => <Avatar key={p.id} name={p.name} size={28} className="ring-2 ring-white" />)}
                          {parts.length > 3 && <div className="w-7 h-7 rounded-full bg-[#E5E7EB] text-[#6B7280] text-xs flex items-center justify-center ring-2 ring-white">+{parts.length - 3}</div>}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                          <button className="text-[#6B7280] hover:text-[#4361EE]"><Edit2 size={15} /></button>
                          <button className="text-[#6B7280] hover:text-[#EF4444]"><Trash2 size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedEvent && <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
    </div>
  );
};

export default Calendar;
