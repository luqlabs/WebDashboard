import React, { useContext, useEffect, useState, useRef } from 'react';
import { TitleContext } from '../App';
import { conversations, candidates } from '../data/mock';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import {
  Search, Filter, Phone, Send, Paperclip, Image as ImageIcon,
  MapPin, Calendar, Briefcase, Building2, MessageCircle
} from 'lucide-react';

const stageVariant = {
  'Sourced': 'gray', 'Applied': 'info', 'Screening': 'warning',
  'Phone interview': 'warning', 'On-site Interview Round 1': 'purple',
  'On-site Interview': 'purple', 'Sent to AM': 'purple', 'Sent to Client': 'purple',
  'Hired': 'teal'
};

const channelLabel = { whatsapp: 'WhatsApp', linkedin: 'LinkedIn', email: 'Email', internal: 'Corecruiter' };

const formatTime = (iso) => {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  } catch { return ''; }
};

const formatDate = (iso) => {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch { return ''; }
};

const groupByDate = (messages) => {
  const groups = {};
  messages.forEach(m => {
    const day = m.timestamp.split('T')[0];
    if (!groups[day]) groups[day] = [];
    groups[day].push(m);
  });
  return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
};

const Messenger = () => {
  const { setTitle } = useContext(TitleContext);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedConv, setSelectedConv] = useState(conversations[0]);
  const [messageInput, setMessageInput] = useState('');
  const [search, setSearch] = useState('');
  const threadEndRef = useRef(null);

  useEffect(() => { setTitle('Messenger'); }, [setTitle]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConv]);

  const filteredConvs = conversations.filter(c => {
    const matchSearch = c.contactName.toLowerCase().includes(search.toLowerCase());
    const matchTab = activeTab === 'All' || (activeTab === 'Unread' && c.unreadCount > 0);
    return matchSearch && matchTab;
  });

  const contactCandidate = selectedConv ? candidates.find(c => c.id === selectedConv.contactId) : null;
  const messageGroups = selectedConv ? groupByDate(selectedConv.messages) : [];

  return (
    <div className="flex h-full overflow-hidden">
      {/* Panel 1: Contact list */}
      <div className="w-[280px] flex-shrink-0 border-r border-[#E5E7EB] flex flex-col bg-white">
        {/* Search */}
        <div className="p-3 border-b border-[#E5E7EB] flex items-center gap-2">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input type="text" placeholder="Search" value={search} onChange={e => setSearch(e.target.value)}
              className="w-full h-8 pl-8 pr-2 bg-[#F3F4F6] border-none rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#4361EE]" />
          </div>
          <button className="text-[#6B7280] hover:text-[#4361EE] p-1.5 rounded-lg hover:bg-[#EEF0FD]">
            <Filter size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#E5E7EB] px-4">
          {['All', 'Unread'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`pb-2.5 mr-5 pt-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab ? 'border-[#4361EE] text-[#4361EE]' : 'border-transparent text-[#6B7280] hover:text-[#111827]'
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Contact list */}
        <div className="flex-1 overflow-y-auto">
          {filteredConvs.map(conv => {
            const isSelected = selectedConv?.id === conv.id;
            return (
              <div key={conv.id} onClick={() => setSelectedConv(conv)}
                className={`flex items-start gap-3 p-3 cursor-pointer border-b border-[#E5E7EB] last:border-0 transition-colors ${
                  isSelected ? 'bg-[#EEF0FD] border-l-2 border-l-[#4361EE]' : 'hover:bg-[#F8F9FF]'
                }`}>
                <Avatar name={conv.contactName} size={40} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm text-[#111827] truncate">{conv.contactName}</span>
                    <span className="text-[10px] text-[#9CA3AF] flex-shrink-0 ml-1">{formatTime(conv.lastTimestamp)}</span>
                  </div>
                  <Badge variant={stageVariant[conv.stage] || 'gray'} size="sm" className="mt-0.5 mb-0.5">{conv.stage}</Badge>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-xs text-[#6B7280] truncate flex-1">{conv.lastMessage}</p>
                    {conv.unreadCount > 0 && (
                      <span className="ml-2 flex-shrink-0 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Panel 2: Chat thread */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#F8F9FF]">
        {selectedConv ? (
          <>
            {/* Thread header */}
            <div className="h-[56px] flex items-center px-5 bg-white border-b border-[#E5E7EB] gap-3">
              <Avatar name={selectedConv.contactName} size={36} />
              <div className="flex-1">
                <p className="font-semibold text-sm text-[#111827]">{selectedConv.contactName}</p>
                <p className="text-xs text-[#6B7280]">{selectedConv.contactPhone}</p>
              </div>
              <button className="text-[#6B7280] hover:text-[#4361EE] hover:bg-[#EEF0FD] p-2 rounded-lg transition-colors">
                <Phone size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {messageGroups.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-[#9CA3AF]">
                  <MessageCircle size={48} className="mb-3 opacity-30" />
                  <p className="text-sm">No messages yet</p>
                </div>
              ) : (
                messageGroups.map(([date, msgs]) => (
                  <div key={date} className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-px bg-[#E5E7EB]" />
                      <span className="text-xs text-[#9CA3AF] bg-[#F3F4F6] px-3 py-1 rounded-full">{formatDate(date + 'T00:00:00Z')}</span>
                      <div className="flex-1 h-px bg-[#E5E7EB]" />
                    </div>
                    {msgs.map(msg => (
                      <div key={msg.id} className={`flex ${msg.direction === 'out' ? 'justify-end' : 'justify-start'} gap-2`}>
                        {msg.direction === 'in' && <Avatar name={selectedConv.contactName} size={28} className="flex-shrink-0 mt-auto" />}
                        <div className={`max-w-[65%] ${msg.direction === 'out' ? 'items-end' : 'items-start'} flex flex-col`}>
                          <p className="text-[10px] text-[#9CA3AF] mb-1">
                            {msg.direction === 'in' ? `From ${channelLabel[msg.channel] || msg.channel}` : `From contact@corecruiter.co`} · {formatTime(msg.timestamp)}
                          </p>
                          <div className={`rounded-2xl px-4 py-2.5 text-sm ${
                            msg.direction === 'out'
                              ? 'bg-[#4361EE] text-white rounded-tr-sm'
                              : 'bg-white border border-[#E5E7EB] text-[#111827] rounded-tl-sm shadow-sm'
                          }`}>
                            {msg.attachment ? (
                              <div className="flex items-center gap-2">
                                <Paperclip size={14} className={msg.direction === 'out' ? 'text-blue-200' : 'text-[#9CA3AF]'} />
                                <div>
                                  <p className="text-xs font-medium">{msg.attachment.name}</p>
                                  <p className={`text-[10px] ${msg.direction === 'out' ? 'text-blue-200' : 'text-[#9CA3AF]'}`}>{msg.attachment.size} · Upload Completed</p>
                                </div>
                              </div>
                            ) : msg.content}
                          </div>
                        </div>
                        {msg.direction === 'out' && <Avatar name="Ryan K" size={28} className="flex-shrink-0 mt-auto" />}
                      </div>
                    ))}
                  </div>
                ))
              )}
              <div ref={threadEndRef} />
            </div>

            {/* Input bar */}
            <div className="p-4 bg-white border-t border-[#E5E7EB]">
              <div className="flex items-center gap-3 bg-[#F8F9FF] border border-[#E5E7EB] rounded-xl px-4 py-2">
                <MessageCircle size={18} className="text-[#22C55E] flex-shrink-0" />
                <input type="text" placeholder="Type a message..." value={messageInput} onChange={e => setMessageInput(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[#111827] focus:outline-none placeholder:text-[#9CA3AF]"
                  onKeyDown={e => { if (e.key === 'Enter' && messageInput.trim()) setMessageInput(''); }} />
                <button className="text-[#9CA3AF] hover:text-[#4361EE] transition-colors"><ImageIcon size={18} /></button>
                <button className="text-[#9CA3AF] hover:text-[#4361EE] transition-colors"><Paperclip size={18} /></button>
                <button onClick={() => setMessageInput('')}
                  className="w-9 h-9 bg-[#4361EE] hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors flex-shrink-0">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-[#9CA3AF]">
            <MessageCircle size={64} className="mb-4 opacity-20" />
            <p>Select a conversation to start messaging</p>
          </div>
        )}
      </div>

      {/* Panel 3: Candidate detail */}
      <div className="w-[260px] flex-shrink-0 border-l border-[#E5E7EB] bg-white flex flex-col overflow-y-auto">
        {selectedConv && (
          <div className="p-5 flex flex-col items-center">
            <Avatar name={selectedConv.contactName} size={64} className="mb-3" />
            <h3 className="font-semibold text-[#111827] text-center">{selectedConv.contactName}</h3>
            <button className="text-xs text-[#4361EE] hover:underline mt-1 mb-4">View profile</button>

            <div className="w-full mb-4">
              <label className="text-xs text-[#6B7280] mb-1 block">Stage</label>
              <select className="w-full h-9 px-3 bg-[#F8F9FF] border border-[#E5E7EB] rounded-lg text-sm text-[#111827] focus:outline-none focus:border-[#4361EE]">
                {['Sourced','Applied','Sent to AM','Sent to Client','Screening','Phone interview','On-site Interview Round 1','On-site Interview','Hired'].map(s => (
                  <option key={s} selected={s === selectedConv.stage}>{s}</option>
                ))}
              </select>
            </div>

            <div className="w-full space-y-3 text-sm border-t border-[#E5E7EB] pt-4">
              {contactCandidate && (
                <>
                  <div className="flex items-center gap-2 text-[#6B7280]">
                    <MapPin size={14} className="text-[#9CA3AF] flex-shrink-0" />
                    <span>{contactCandidate.city}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6B7280]">
                    <Phone size={14} className="text-[#4361EE] flex-shrink-0" />
                    <a href={`tel:${contactCandidate.phone}`} className="text-[#4361EE] hover:underline">{contactCandidate.phone}</a>
                  </div>
                  <div className="flex items-center gap-2 text-[#6B7280]">
                    <Briefcase size={14} className="text-[#9CA3AF] flex-shrink-0" />
                    <span className="truncate">{contactCandidate.jobTitle}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6B7280]">
                    <Building2 size={14} className="text-[#9CA3AF] flex-shrink-0" />
                    <span className="truncate">{contactCandidate.company}</span>
                  </div>
                  <div className="flex items-start gap-2 text-[#6B7280] border-t border-[#E5E7EB] pt-3">
                    <div>
                      <p className="font-medium text-[#111827] text-sm mb-1">About</p>
                      <p className="text-xs leading-relaxed">Experienced professional with a strong background in their field. Passionate about delivering quality results and continuous improvement.</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messenger;
