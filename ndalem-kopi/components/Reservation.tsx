
import React, { useState } from 'react';
import { Calendar, Users, Clock, CheckCircle, Bell } from 'lucide-react';

const Reservation: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notifications: 'email'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <section id="reservation" className="py-24 bg-cream scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="bg-white p-12 rounded-3xl shadow-xl border border-amber-100 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} />
            </div>
            <h2 className="text-3xl font-serif font-bold text-wood mb-4">Reservasi Berhasil!</h2>
            <p className="text-gray-600 mb-8">
              Terima kasih, <strong>{formData.name}</strong>. Meja Anda untuk {formData.guests} orang pada {formData.date} pukul {formData.time} telah kami catat.
            </p>
            <div className="bg-amber-50 p-6 rounded-2xl inline-flex items-center gap-3 text-amber-800 font-medium">
              <Bell size={20} />
              Konfirmasi telah dikirim melalui {formData.notifications === 'email' ? 'Email' : 'WhatsApp/SMS'}.
            </div>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-10 block w-full text-amber-700 font-bold hover:underline"
            >
              Buat Reservasi Baru
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservation" className="py-24 bg-cream scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-8 lg:p-16 bg-wood text-white">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Pesan Meja Anda</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Pastikan Anda mendapatkan tempat terbaik untuk momen spesial Anda. Kami merekomendasikan reservasi minimal 24 jam sebelumnya, terutama untuk akhir pekan.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-amber-500">
                  <Calendar size={20} />
                </div>
                <span>Pilih Tanggal & Waktu</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-amber-500">
                  <Users size={20} />
                </div>
                <span>Tentukan Jumlah Tamu</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-amber-500">
                  <Bell size={20} />
                </div>
                <span>Dapatkan Notifikasi Instan</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 p-8 lg:p-16">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nama Lengkap</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    placeholder="Contoh: Budi Santoso"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nomor Telepon</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    placeholder="0812xxxx"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Tanggal</label>
                  <input 
                    required
                    type="date" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Jam</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                  >
                    <option>09:00</option>
                    <option>12:00</option>
                    <option>15:00</option>
                    <option>18:00</option>
                    <option>20:00</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Jumlah Tamu</label>
                <div className="flex gap-4">
                  {['2', '4', '6', '10+'].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setFormData({...formData, guests: num})}
                      className={`flex-1 py-3 rounded-xl border font-bold transition-all ${
                        formData.guests === num ? 'bg-amber-600 border-amber-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-amber-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Notifikasi Melalui</label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="notif" 
                      value="email" 
                      checked={formData.notifications === 'email'}
                      onChange={(e) => setFormData({...formData, notifications: e.target.value})}
                      className="text-amber-600 focus:ring-amber-500" 
                    />
                    <span className="text-gray-600">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="notif" 
                      value="sms" 
                      checked={formData.notifications === 'sms'}
                      onChange={(e) => setFormData({...formData, notifications: e.target.value})}
                      className="text-amber-600 focus:ring-amber-500" 
                    />
                    <span className="text-gray-600">WhatsApp / SMS</span>
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-1"
              >
                Konfirmasi Reservasi
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
