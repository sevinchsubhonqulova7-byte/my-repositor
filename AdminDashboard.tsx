import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, BookOpen, GraduationCap, Users, 
  Phone, MessageSquare, LogOut, Plus, Trash2, Edit2, CheckCircle, Clock, Settings, Shield, Image as ImageIcon
} from 'lucide-react';
import { AppData, Subject, Course, Teacher } from '../types';

interface AdminDashboardProps {
  data: AppData;
  updateData: (newData: Partial<AppData>) => void;
  onLogout: () => void;
  markMessageAsRead: (id: string) => void;
  deleteMessage: (id: string) => void;
}

export default function AdminDashboard({ data, updateData, onLogout, markMessageAsRead, deleteMessage }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('stats');

  const tabs = [
    { id: 'stats', name: 'Statistika', icon: LayoutDashboard },
    { id: 'subjects', name: 'Fanlar', icon: BookOpen },
    { id: 'courses', name: 'Kurslar', icon: GraduationCap },
    { id: 'teachers', name: 'O\'qituvchilar', icon: Users },
    { id: 'contact', name: 'Aloqa', icon: Phone },
    { id: 'messages', name: 'Xabarlar', icon: MessageSquare },
    { id: 'settings', name: 'Sozlamalar', icon: Settings },
  ];

  const [settingsForm, setSettingsForm] = useState({
    currentPassword: '',
    newLogin: data.adminCredentials.login,
    newPassword: '',
    confirmPassword: ''
  });

  const [settingsError, setSettingsError] = useState('');
  const [settingsSuccess, setSettingsSuccess] = useState('');

  const handleHeroImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Rasm hajmi juda katta (max 2MB).');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        updateData({ heroImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsError('');
    setSettingsSuccess('');

    if (settingsForm.currentPassword !== data.adminCredentials.password) {
      setSettingsError('Hozirgi parol noto\'g\'ri!');
      return;
    }

    if (settingsForm.newPassword !== settingsForm.confirmPassword) {
      setSettingsError('Yangi parollar mos kelmadi!');
      return;
    }

    if (settingsForm.newPassword.length < 6) {
      setSettingsError('Yangi parol kamida 6 ta belgidan iborat bo\'lishi kerak!');
      return;
    }

    updateData({
      adminCredentials: {
        login: settingsForm.newLogin,
        password: settingsForm.newPassword
      }
    });

    setSettingsSuccess('Login va parol muvaffaqiyatli o\'zgartirildi!');
    setSettingsForm({ ...settingsForm, currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, teacherId: string) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (limit to 2MB for localStorage safety)
      if (file.size > 2 * 1024 * 1024) {
        alert('Rasm hajmi juda katta (max 2MB). Iltimos kichikroq rasm tanlang.');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        updateData({ 
          teachers: data.teachers.map(t => t.id === teacherId ? { ...t, image: base64String } : t) 
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'stats':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(data.stats).map(([key, value]) => (
                <div key={key} className="glass-card">
                  <h4 className="text-text/40 text-xs uppercase font-bold mb-2">{key}</h4>
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => updateData({ stats: { ...data.stats, [key]: e.target.value } })}
                    className="bg-transparent text-2xl font-bold outline-none border-b border-white/10 focus:border-accent w-full"
                  />
                </div>
              ))}
            </div>
            
            <div className="glass-card">
              <h3 className="text-xl font-bold mb-6">Oxirgi xabarlar</h3>
              <div className="space-y-4">
                {data.messages.slice(0, 5).map(msg => (
                  <div key={msg.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <div className="font-bold">{msg.name}</div>
                      <div className="text-xs text-text/40">{new Date(msg.date).toLocaleString()}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${msg.status === 'new' ? 'bg-accent text-white' : 'bg-white/10 text-text/40'}`}>
                      {msg.status === 'new' ? 'Yangi' : 'O\'qilgan'}
                    </span>
                  </div>
                ))}
                {data.messages.length === 0 && <p className="text-text/40 text-center py-8">Xabarlar yo'q</p>}
              </div>
            </div>
          </div>
        );

      case 'subjects':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold">Fanlar boshqaruvi</h3>
              <button 
                onClick={() => {
                  const newSubject: Subject = { id: Date.now().toString(), name: 'Yangi fan', description: 'Qisqa tavsif', fullDescription: 'Batafsil ma\'lumot', teacherExperience: '0 yil', icon: 'Book' };
                  updateData({ subjects: [...data.subjects, newSubject] });
                }}
                className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
              >
                <Plus size={18} /> Qo'shish
              </button>
            </div>
            <div className="grid gap-6">
              {data.subjects.map(subject => (
                <div key={subject.id} className="glass-card space-y-4">
                  <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                    <div className="flex-1 grid md:grid-cols-3 gap-4 w-full">
                      <input
                        value={subject.name}
                        onChange={(e) => updateData({ subjects: data.subjects.map(s => s.id === subject.id ? { ...s, name: e.target.value } : s) })}
                        className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                        placeholder="Fan nomi"
                      />
                      <input
                        value={subject.teacherExperience}
                        onChange={(e) => updateData({ subjects: data.subjects.map(s => s.id === subject.id ? { ...s, teacherExperience: e.target.value } : s) })}
                        className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                        placeholder="Tajriba"
                      />
                      <input
                        value={subject.icon}
                        onChange={(e) => updateData({ subjects: data.subjects.map(s => s.id === subject.id ? { ...s, icon: e.target.value } : s) })}
                        className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                        placeholder="Lucide Icon nomi"
                      />
                    </div>
                    <button 
                      onClick={() => updateData({ subjects: data.subjects.filter(s => s.id !== subject.id) })}
                      className="text-accent hover:bg-accent/10 p-2 rounded-lg transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-text/40 font-bold uppercase">Qisqa tavsif</label>
                    <textarea
                      value={subject.description}
                      onChange={(e) => updateData({ subjects: data.subjects.map(s => s.id === subject.id ? { ...s, description: e.target.value } : s) })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                      rows={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-text/40 font-bold uppercase">Batafsil ma'lumot (Modalda chiqadi)</label>
                    <textarea
                      value={subject.fullDescription}
                      onChange={(e) => updateData({ subjects: data.subjects.map(s => s.id === subject.id ? { ...s, fullDescription: e.target.value } : s) })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                      rows={3}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'courses':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold">Kurslar boshqaruvi</h3>
              <button 
                onClick={() => {
                  const newCourse: Course = { id: Date.now().toString(), name: 'Yangi kurs', duration: '0 oy', price: '0 so\'m', lessonsPerWeek: '0 marta', description: 'Tavsif' };
                  updateData({ courses: [...data.courses, newCourse] });
                }}
                className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
              >
                <Plus size={18} /> Qo'shish
              </button>
            </div>
            <div className="grid gap-4">
              {data.courses.map(course => (
                <div key={course.id} className="glass-card space-y-4">
                  <div className="grid md:grid-cols-4 gap-4">
                    <input
                      value={course.name}
                      onChange={(e) => updateData({ courses: data.courses.map(c => c.id === course.id ? { ...c, name: e.target.value } : c) })}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                    />
                    <input
                      value={course.duration}
                      onChange={(e) => updateData({ courses: data.courses.map(c => c.id === course.id ? { ...c, duration: e.target.value } : c) })}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                    />
                    <input
                      value={course.price}
                      onChange={(e) => updateData({ courses: data.courses.map(c => c.id === course.id ? { ...c, price: e.target.value } : c) })}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                    />
                    <input
                      value={course.lessonsPerWeek}
                      onChange={(e) => updateData({ courses: data.courses.map(c => c.id === course.id ? { ...c, lessonsPerWeek: e.target.value } : c) })}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex gap-4 items-center">
                    <textarea
                      value={course.description}
                      onChange={(e) => updateData({ courses: data.courses.map(c => c.id === course.id ? { ...c, description: e.target.value } : c) })}
                      className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                      rows={1}
                    />
                    <button 
                      onClick={() => updateData({ courses: data.courses.filter(c => c.id !== course.id) })}
                      className="text-accent hover:bg-accent/10 p-2 rounded-lg transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'teachers':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold">O'qituvchilar boshqaruvi</h3>
              <button 
                onClick={() => {
                  const newTeacher: Teacher = { id: Date.now().toString(), name: 'Yangi o\'qituvchi', subject: 'Fan', experience: '0 yil', rating: 5, image: 'https://picsum.photos/seed/new/400/500' };
                  updateData({ teachers: [...data.teachers, newTeacher] });
                }}
                className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
              >
                <Plus size={18} /> Qo'shish
              </button>
            </div>
            <div className="grid md:grid-cols-1 gap-6">
              {data.teachers.map(teacher => (
                <div key={teacher.id} className="glass-card flex flex-col md:flex-row gap-6">
                  <div className="space-y-4">
                    <div className="relative group w-32 h-40 mx-auto">
                      <img src={teacher.image} className="w-full h-full rounded-xl object-cover" />
                      <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer rounded-xl text-white text-[10px] font-bold uppercase text-center p-2">
                        <Plus size={20} className="mb-1" />
                        Rasm yuklash
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageUpload(e, teacher.id)}
                        />
                      </label>
                    </div>
                    <button 
                      onClick={() => {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.accept = 'image/*';
                        input.onchange = (e: any) => handleImageUpload(e, teacher.id);
                        input.click();
                      }}
                      className="w-full py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase hover:bg-accent hover:text-white transition-all"
                    >
                      Rasm almashtirish
                    </button>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-text/40 font-bold uppercase">Ism Familya</label>
                        <input
                          value={teacher.name}
                          onChange={(e) => updateData({ teachers: data.teachers.map(t => t.id === teacher.id ? { ...t, name: e.target.value } : t) })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-text/40 font-bold uppercase">Fan</label>
                        <input
                          value={teacher.subject}
                          onChange={(e) => updateData({ teachers: data.teachers.map(t => t.id === teacher.id ? { ...t, subject: e.target.value } : t) })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-text/40 font-bold uppercase">Tajriba</label>
                        <input
                          value={teacher.experience}
                          onChange={(e) => updateData({ teachers: data.teachers.map(t => t.id === teacher.id ? { ...t, experience: e.target.value } : t) })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-text/40 font-bold uppercase">Reyting (0-5)</label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="5"
                          value={teacher.rating}
                          onChange={(e) => updateData({ teachers: data.teachers.map(t => t.id === teacher.id ? { ...t, rating: parseFloat(e.target.value) } : t) })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
                        />
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => updateData({ teachers: data.teachers.filter(t => t.id !== teacher.id) })}
                    className="text-accent hover:bg-accent/10 p-2 rounded-lg h-fit transition-colors self-start"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="glass-card max-w-2xl mx-auto space-y-8">
            <h3 className="text-2xl font-bold">Aloqa ma'lumotlari</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-text/40 uppercase mb-2">Telefon</label>
                <input
                  value={data.contactInfo.phone}
                  onChange={(e) => updateData({ contactInfo: { ...data.contactInfo, phone: e.target.value } })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text/40 uppercase mb-2">Manzil</label>
                <input
                  value={data.contactInfo.address}
                  onChange={(e) => updateData({ contactInfo: { ...data.contactInfo, address: e.target.value } })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text/40 uppercase mb-2">Ish vaqti</label>
                <input
                  value={data.contactInfo.workingHours}
                  onChange={(e) => updateData({ contactInfo: { ...data.contactInfo, workingHours: e.target.value } })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                />
              </div>
            </div>
          </div>
        );

      case 'messages':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Kelgan xabarlar</h3>
            <div className="grid gap-4">
              {data.messages.map(msg => (
                <div key={msg.id} className={`glass-card border-l-4 ${msg.status === 'new' ? 'border-l-accent' : 'border-l-white/10'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-lg font-bold">{msg.name}</h4>
                      <p className="text-sm text-accent font-medium">{msg.phone}</p>
                      <p className="text-xs text-text/40">{new Date(msg.date).toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      {msg.status === 'new' && (
                        <button 
                          onClick={() => markMessageAsRead(msg.id)}
                          className="p-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all"
                          title="O'qildi deb belgilash"
                        >
                          <CheckCircle size={18} />
                        </button>
                      )}
                      <button 
                        onClick={() => deleteMessage(msg.id)}
                        className="p-2 rounded-lg bg-accent/10 text-accent hover:bg-accent hover:text-white transition-all"
                        title="O'chirish"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <p className="text-text/70 bg-white/5 p-4 rounded-xl italic">"{msg.message}"</p>
                </div>
              ))}
              {data.messages.length === 0 && (
                <div className="text-center py-20 glass-card">
                  <MessageSquare className="mx-auto text-text/10 mb-4" size={48} />
                  <p className="text-text/40">Hozircha xabarlar yo'q</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-8">
            <div className="glass-card">
              <div className="flex items-center gap-3 mb-6">
                <ImageIcon className="text-accent" size={24} />
                <h3 className="text-2xl font-bold">Asosiy rasm va Statistika</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="space-y-4">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 group bg-black/40">
                    <img src={data.heroImage} className="w-full h-full object-contain" />
                    <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white">
                      <Plus size={32} className="mb-2" />
                      <span>Rasmni almashtirish</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleHeroImageUpload} />
                    </label>
                  </div>
                  <p className="text-text/60 text-xs">
                    Tavsiya etilgan nisbat: 4:3. Rasm kesilmasligi uchun "contain" rejimi yoqildi.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text/40 uppercase">O'quvchilar</label>
                      <input 
                        type="text"
                        value={data.stats.students}
                        onChange={(e) => updateData({ stats: { ...data.stats, students: e.target.value } })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text/40 uppercase">Fanlar</label>
                      <input 
                        type="text"
                        value={data.stats.subjects}
                        onChange={(e) => updateData({ stats: { ...data.stats, subjects: e.target.value } })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text/40 uppercase">Muvaffaqiyat (%)</label>
                      <input 
                        type="text"
                        value={data.stats.successRate}
                        onChange={(e) => updateData({ stats: { ...data.stats, successRate: e.target.value } })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text/40 uppercase">Tajriba</label>
                      <input 
                        type="text"
                        value={data.stats.experience}
                        onChange={(e) => updateData({ stats: { ...data.stats, experience: e.target.value } })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = 'image/*';
                      input.onchange = (e: any) => handleHeroImageUpload(e);
                      input.click();
                    }}
                    className="w-full btn-outline py-3 flex items-center justify-center gap-2"
                  >
                    <ImageIcon size={18} /> Yangi rasm yuklash
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-card max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="text-accent" size={24} />
                <h3 className="text-2xl font-bold">Xavfsizlik sozlamalari</h3>
              </div>
              <form onSubmit={handleUpdateCredentials} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text/40 uppercase">Hozirgi parol</label>
                    <input 
                      type="password"
                      required
                      value={settingsForm.currentPassword}
                      onChange={(e) => setSettingsForm({ ...settingsForm, currentPassword: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                      placeholder="••••••••"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text/40 uppercase">Yangi Login</label>
                    <input 
                      type="text"
                      required
                      value={settingsForm.newLogin}
                      onChange={(e) => setSettingsForm({ ...settingsForm, newLogin: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text/40 uppercase">Yangi Parol</label>
                    <input 
                      type="password"
                      required
                      value={settingsForm.newPassword}
                      onChange={(e) => setSettingsForm({ ...settingsForm, newPassword: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                      placeholder="Kamida 6 belgi"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text/40 uppercase">Parolni tasdiqlang</label>
                    <input 
                      type="password"
                      required
                      value={settingsForm.confirmPassword}
                      onChange={(e) => setSettingsForm({ ...settingsForm, confirmPassword: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {settingsError && <p className="text-accent text-sm bg-accent/10 p-3 rounded-lg border border-accent/20">{settingsError}</p>}
                {settingsSuccess && <p className="text-green-500 text-sm bg-green-500/10 p-3 rounded-lg border border-green-500/20">{settingsSuccess}</p>}

                <button type="submit" className="btn-primary py-3 px-8">
                  O'zgarishlarni saqlash
                </button>
              </form>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-secondary border-r border-white/5 flex flex-col">
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="bg-accent p-1.5 rounded-lg">
              <GraduationCap className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-serif font-bold tracking-tighter text-white">
              ALI <span className="text-accent">ADMIN</span>
            </span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'text-text/50 hover:bg-white/5 hover:text-white'
              }`}
            >
              <tab.icon size={20} />
              <span className="font-medium">{tab.name}</span>
              {tab.id === 'messages' && data.messages.filter(m => m.status === 'new').length > 0 && (
                <span className="ml-auto bg-white text-accent text-[10px] font-black px-2 py-0.5 rounded-full">
                  {data.messages.filter(m => m.status === 'new').length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-accent hover:bg-accent/10 transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold">Xush kelibsiz!</h2>
            <p className="text-text/40 text-sm">Bugun markazda nimalar yangilik?</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold">{data.adminCredentials.login}</div>
              <div className="text-[10px] text-accent font-black uppercase tracking-widest">Super Admin</div>
            </div>
            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-accent/20 uppercase">
              {data.adminCredentials.login.charAt(0)}
            </div>
          </div>
        </header>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  );
}
