import React, { useContext, useEffect, useState } from 'react';
import { TitleContext } from '../App';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import {
  Mail, Phone, MapPin, Calendar, Camera, Edit2,
  Bell, Shield, Key, AlertTriangle, Save, X, Check
} from 'lucide-react';

const mockUser = {
  firstName: 'Ryan',
  lastName: 'Kowalski',
  email: 'ryan.kowalski@corecruiter.co',
  phone: '+1 (415) 555-0192',
  department: 'Recruitment',
  role: 'Senior Recruiter',
  location: 'San Francisco, CA',
  memberSince: 'March 2021',
  bio: 'Experienced senior recruiter with 7+ years in tech hiring. Passionate about connecting talent with the right opportunities and building strong teams.'
};

const Toggle = ({ enabled, onToggle }) => (
  <button onClick={onToggle}
    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${enabled ? 'bg-[#4361EE]' : 'bg-[#D1D5DB]'}`}>
    <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${enabled ? 'translate-x-4.5' : 'translate-x-0.5'}`}
      style={{ transform: enabled ? 'translateX(18px)' : 'translateX(2px)' }} />
  </button>
);

const MyProfile = () => {
  const { setTitle } = useContext(TitleContext);
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...mockUser });
  const [saved, setSaved] = useState(false);

  const [notifSettings, setNotifSettings] = useState({
    newCandidate: true,
    interviewScheduled: true,
    vacancyClosed: false,
    weeklySummary: true,
    systemUpdates: false,
  });

  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });

  useEffect(() => { setTitle('My Profile'); }, [setTitle]);

  const handleSave = () => {
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleCancel = () => {
    setFormData({ ...mockUser });
    setIsEditing(false);
  };

  const notifItems = [
    { key: 'newCandidate', label: 'New candidate applied', desc: 'Get notified when a new candidate applies to one of your vacancies' },
    { key: 'interviewScheduled', label: 'Interview scheduled', desc: 'Receive reminders before scheduled interviews' },
    { key: 'vacancyClosed', label: 'Vacancy closed', desc: 'Get notified when a vacancy is successfully filled' },
    { key: 'weeklySummary', label: 'Weekly summary email', desc: 'Receive a weekly digest of your recruitment activity' },
    { key: 'systemUpdates', label: 'System updates', desc: 'Be informed about new features and platform updates' },
  ];

  return (
    <div className="grid grid-cols-3 gap-6 h-full">
      {/* Left Card */}
      <div className="col-span-1">
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 flex flex-col items-center text-center">
          {/* Avatar with edit overlay */}
          <div className="relative group mb-4">
            <Avatar name={`${formData.firstName} ${formData.lastName}`} size={80} className="cursor-pointer" />
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <Camera size={20} className="text-white" />
            </div>
          </div>

          <h2 className="text-lg font-bold text-[#111827]">{formData.firstName} {formData.lastName}</h2>
          <p className="text-sm text-[#6B7280] mb-2">{formData.role}</p>
          <Badge variant="success">Active</Badge>

          <hr className="w-full my-4 border-[#E5E7EB]" />

          <div className="w-full space-y-3 text-sm text-left">
            <div className="flex items-center gap-3 text-[#6B7280]">
              <Mail size={15} className="text-[#9CA3AF] flex-shrink-0" />
              <span className="truncate">{formData.email}</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <Phone size={15} className="text-[#9CA3AF] flex-shrink-0" />
              <span>{formData.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <MapPin size={15} className="text-[#9CA3AF] flex-shrink-0" />
              <span>{formData.location}</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <Calendar size={15} className="text-[#9CA3AF] flex-shrink-0" />
              <span>Member since {formData.memberSince}</span>
            </div>
          </div>

          <hr className="w-full my-4 border-[#E5E7EB]" />

          <button className="w-full py-2 border border-[#4361EE] text-[#4361EE] rounded-lg text-sm font-medium hover:bg-[#EEF0FD] transition-colors flex items-center justify-center gap-2">
            <Edit2 size={15} /> Edit Profile
          </button>
        </div>
      </div>

      {/* Right section */}
      <div className="col-span-2">
        <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col h-full">
          {/* Tabs */}
          <div className="flex border-b border-[#E5E7EB] px-6">
            {[
              { key: 'personal', label: 'Personal Info', icon: Edit2 },
              { key: 'notifications', label: 'Notifications', icon: Bell },
              { key: 'security', label: 'Security', icon: Shield },
            ].map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 pb-3 mr-7 pt-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === key ? 'border-[#4361EE] text-[#4361EE]' : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                }`}>
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {/* Personal Info */}
            {activeTab === 'personal' && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-semibold text-[#111827]">Personal Information</h3>
                  {!isEditing ? (
                    <button onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-3 py-1.5 border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280] hover:bg-gray-50">
                      <Edit2 size={14} /> Edit
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={handleCancel} className="flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280] hover:bg-gray-50">
                        <X size={14} /> Cancel
                      </button>
                      <button onClick={handleSave} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#4361EE] text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                        <Save size={14} /> Save
                      </button>
                    </div>
                  )}
                </div>

                {saved && (
                  <div className="mb-4 flex items-center gap-2 text-[#15803D] bg-[#DCFCE7] px-4 py-2.5 rounded-lg text-sm">
                    <Check size={16} /> Profile saved successfully
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key: 'firstName', label: 'First name' },
                    { key: 'lastName', label: 'Last name' },
                    { key: 'email', label: 'Email', type: 'email' },
                    { key: 'phone', label: 'Phone', type: 'tel' },
                    { key: 'department', label: 'Department' },
                    { key: 'role', label: 'Role' },
                    { key: 'location', label: 'Location' },
                  ].map(field => (
                    <div key={field.key} className={field.key === 'location' ? 'col-span-2' : ''}>
                      <label className="text-xs text-[#6B7280] mb-1.5 block font-medium">{field.label}</label>
                      <input type={field.type || 'text'} value={formData[field.key]}
                        onChange={e => setFormData(prev => ({ ...prev, [field.key]: e.target.value }))}
                        readOnly={!isEditing}
                        className={`w-full h-9 px-3 border rounded-lg text-sm text-[#111827] focus:outline-none transition-colors ${
                          isEditing ? 'border-[#E5E7EB] bg-white focus:border-[#4361EE] focus:ring-1 focus:ring-[#4361EE]' : 'border-transparent bg-[#F8F9FF]'
                        }`} />
                    </div>
                  ))}
                  <div className="col-span-2">
                    <label className="text-xs text-[#6B7280] mb-1.5 block font-medium">Bio</label>
                    <textarea value={formData.bio} readOnly={!isEditing}
                      onChange={e => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                      rows={3}
                      className={`w-full px-3 py-2 border rounded-lg text-sm text-[#111827] focus:outline-none resize-none transition-colors ${
                        isEditing ? 'border-[#E5E7EB] bg-white focus:border-[#4361EE] focus:ring-1 focus:ring-[#4361EE]' : 'border-transparent bg-[#F8F9FF]'
                      }`} />
                  </div>
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div>
                <div className="mb-5">
                  <h3 className="font-semibold text-[#111827]">Notification Preferences</h3>
                  <p className="text-sm text-[#6B7280] mt-1">Manage how you receive notifications</p>
                </div>
                <div className="space-y-1">
                  {notifItems.map(({ key, label, desc }) => (
                    <div key={key} className="flex items-center justify-between py-4 border-b border-[#E5E7EB] last:border-0">
                      <div className="flex-1 pr-6">
                        <p className="text-sm font-medium text-[#111827]">{label}</p>
                        <p className="text-xs text-[#9CA3AF] mt-0.5">{desc}</p>
                      </div>
                      <Toggle enabled={notifSettings[key]} onToggle={() => setNotifSettings(prev => ({ ...prev, [key]: !prev[key] }))} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-[#111827] mb-1">Change Password</h3>
                  <p className="text-sm text-[#6B7280] mb-4">Ensure your account stays secure with a strong password</p>
                  <div className="space-y-3 max-w-md">
                    {[
                      { key: 'current', label: 'Current password', placeholder: 'Enter current password' },
                      { key: 'newPass', label: 'New password', placeholder: 'Enter new password' },
                      { key: 'confirm', label: 'Confirm new password', placeholder: 'Confirm new password' },
                    ].map(({ key, label, placeholder }) => (
                      <div key={key}>
                        <label className="text-xs text-[#6B7280] mb-1.5 block font-medium">{label}</label>
                        <input type="password" value={passwords[key]} placeholder={placeholder}
                          onChange={e => setPasswords(prev => ({ ...prev, [key]: e.target.value }))}
                          className="w-full h-9 px-3 border border-[#E5E7EB] rounded-lg text-sm text-[#111827] focus:outline-none focus:border-[#4361EE] focus:ring-1 focus:ring-[#4361EE]" />
                      </div>
                    ))}
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#4361EE] hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors mt-2">
                      <Key size={15} /> Update Password
                    </button>
                  </div>
                </div>

                <hr className="border-[#E5E7EB]" />

                <div>
                  <h3 className="font-semibold text-[#EF4444] mb-1">Danger Zone</h3>
                  <p className="text-sm text-[#6B7280] mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                  <div className="flex items-start gap-3 p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-xl">
                    <AlertTriangle size={18} className="text-[#EF4444] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#111827]">Delete Account</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">This action is permanent and cannot be undone.</p>
                    </div>
                    <button className="px-3 py-1.5 border border-[#EF4444] text-[#EF4444] rounded-lg text-sm font-medium hover:bg-[#FEE2E2] transition-colors flex-shrink-0">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
