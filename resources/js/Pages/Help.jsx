import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Help() {
    const [activeFaq, setActiveFaq] = useState(null);

    const faqs = [
        {
            id: 1,
            question: "Bagaimana cara menambahkan kendaraan baru?",
            answer: "Anda dapat pergi ke menu 'Kendaraan' di sidebar, lalu klik tombol 'Tambah Kendaraan' di pojok kanan atas. Isi formulir dengan lengkap dan simpan."
        },
        {
            id: 2,
            question: "Apa yang terjadi jika lisensi perusahaan saya kedaluwarsa?",
            answer: "Jika lisensi kedaluwarsa, seluruh akses ke fitur operasional (seperti pengelolaan kendaraan, servis, dan log perjalanan) akan ditangguhkan sementara. Anda hanya dapat melihat Dashboard peringatan dan menu pengaturan. Segera hubungi tim sales kami untuk memperbarui lisensi."
        },
        {
            id: 3,
            question: "Bagaimana cara mencatat pengisian BBM?",
            answer: "Buka menu 'Riwayat Aktifitas' > 'Pengisian BBM'. Klik tombol 'Catat BBM', pilih kendaraan, masukkan jumlah liter, total biaya, dan unggah foto struk sebagai bukti."
        },
        {
            id: 4,
            question: "Apakah saya bisa mengatur jadwal servis rutin?",
            answer: "Ya, pada modul Servis, Anda bisa mencatat riwayat servis dan kami sedang mengembangkan fitur pengingat otomatis untuk servis berikutnya berdasarkan Odometer (KM)."
        }
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Pusat Bantuan — FleetMonitor" />

            <div style={{ padding: '1rem' }}>
                <div style={{ background: '#FFF', borderRadius: '24px', padding: '2.5rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                    
                    {/* Header */}
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#F0F9FF', color: '#0EA5E9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                                <line x1="12" y1="17" x2="12.01" y2="17"></line>
                            </svg>
                        </div>
                        <h1 style={{ fontSize: '2.25rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.5rem 0' }}>Pusat Bantuan</h1>
                        <p style={{ fontSize: '1.1rem', color: '#64748B', maxWidth: '600px', margin: '0 auto' }}>
                            Temukan jawaban untuk pertanyaan umum atau hubungi tim dukungan kami jika Anda membutuhkan bantuan lebih lanjut.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem' }}>
                        
                        {/* FAQ Section */}
                        <div>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1E293B', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                Pertanyaan Umum (FAQ)
                            </h2>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {faqs.map((faq) => (
                                    <div 
                                        key={faq.id} 
                                        style={{ 
                                            background: '#F8FAFC', 
                                            border: '1px solid #E2E8F0', 
                                            borderRadius: '16px', 
                                            overflow: 'hidden',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        <button 
                                            onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                                            style={{ 
                                                width: '100%', 
                                                display: 'flex', 
                                                justifyContent: 'space-between', 
                                                alignItems: 'center', 
                                                padding: '1.25rem 1.5rem', 
                                                background: 'transparent', 
                                                border: 'none', 
                                                cursor: 'pointer',
                                                textAlign: 'left'
                                            }}
                                        >
                                            <span style={{ fontSize: '1rem', fontWeight: '700', color: '#334155' }}>{faq.question}</span>
                                            <div style={{ 
                                                width: '28px', 
                                                height: '28px', 
                                                borderRadius: '50%', 
                                                background: activeFaq === faq.id ? '#DBEAFE' : '#E2E8F0', 
                                                color: activeFaq === faq.id ? '#2563EB' : '#64748B', 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                justifyContent: 'center',
                                                transition: 'transform 0.3s ease',
                                                transform: activeFaq === faq.id ? 'rotate(180deg)' : 'rotate(0)'
                                            }}>
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                                            </div>
                                        </button>
                                        
                                        <div style={{ 
                                            maxHeight: activeFaq === faq.id ? '200px' : '0', 
                                            overflow: 'hidden', 
                                            transition: 'max-height 0.3s ease-in-out' 
                                        }}>
                                            <div style={{ padding: '0 1.5rem 1.25rem 1.5rem', color: '#475569', fontSize: '0.95rem', lineHeight: 1.6 }}>
                                                {faq.answer}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact Section */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ background: '#EFF6FF', borderRadius: '24px', padding: '2rem', border: '1px solid #BFDBFE' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: '#3B82F6', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1E3A8A', margin: '0 0 0.5rem 0' }}>Live Chat</h3>
                                <p style={{ fontSize: '0.9rem', color: '#1E40AF', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                                    Chat dengan tim dukungan kami untuk mendapatkan respon cepat. (Senin-Jumat, 09:00 - 17:00)
                                </p>
                                <button style={{ width: '100%', padding: '0.75rem', background: '#2563EB', color: '#FFF', borderRadius: '12px', border: 'none', fontWeight: '700', fontSize: '0.9rem', cursor: 'pointer', boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}>
                                    Mulai Chat
                                </button>
                            </div>

                            <div style={{ background: '#FEF2F2', borderRadius: '24px', padding: '2rem', border: '1px solid #FECACA' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: '#EF4444', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#991B1B', margin: '0 0 0.5rem 0' }}>Email Support</h3>
                                <p style={{ fontSize: '0.9rem', color: '#B91C1C', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                                    Kirimkan pertanyaan detail atau laporan bug ke tim teknis kami.
                                </p>
                                <a href="mailto:support@befleet.com" style={{ display: 'block', width: '100%', padding: '0.75rem', background: '#DC2626', color: '#FFF', borderRadius: '12px', border: 'none', fontWeight: '700', fontSize: '0.9rem', cursor: 'pointer', textAlign: 'center', textDecoration: 'none', boxShadow: '0 4px 14px rgba(220,38,38,0.3)' }}>
                                    support@befleet.com
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
