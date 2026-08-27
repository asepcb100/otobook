import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link } from '@inertiajs/react';

export default function Dashboard({ stats, tripsThisWeek = 0, recentTrips = [], recentFuelLogs = [] }) {
    const user = usePage().props.auth.user;

    const isAdmin = user?.role?.nama_role === 'Admin';
    
    // Ensure stats exist in case of a fallback
    const { totalArmada = 0, dokumenLengkap = 0, sedangServis = 0 } = stats || {};
    
    // Calculate percentages for the UI
    const docPercent = totalArmada > 0 ? Math.round((dokumenLengkap / totalArmada) * 100) : 0;
    const servicePercent = totalArmada > 0 ? Math.round((sedangServis / totalArmada) * 100) : 0;

    const isSuperAdmin = user?.role?.nama_role === 'Super Admin';
    const isCompanyActive = isSuperAdmin || (user.company && user.company.status === 'Aktif');

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard — OtoMonitor" />

            {/* Container for the whole dashboard content */}
            <div style={{ display: 'flex', gap: '2rem', minHeight: 'calc(100vh - 40px)', padding: '0.5rem', paddingBottom: '3rem' }}>
                
                {/* LEFT MAIN SECTION */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    {/* Error Flash Message Display */}
                    {usePage().props.flash?.error && (
                        <div style={{ background: '#FEF2F2', color: '#DC2626', padding: '1rem', borderRadius: '12px', border: '1px solid #FECACA', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                            <span style={{ fontWeight: '600' }}>{usePage().props.flash.error}</span>
                        </div>
                    )}

                    {!isCompanyActive ? (
                        /* INACTIVE LICENSE VIEW */
                        <div style={{ background: '#FEF2F2', borderRadius: '24px', padding: '3rem', border: '2px dashed #FECACA', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', flex: 1 }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#FEE2E2', color: '#DC2626', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                            </div>
                            <h2 style={{ fontSize: '2rem', fontWeight: '900', color: '#991B1B', margin: '0 0 1rem 0' }}>Akses Ditangguhkan</h2>
                            <p style={{ fontSize: '1rem', color: '#7F1D1D', maxWidth: '600px', margin: '0 0 2rem 0', lineHeight: 1.6 }}>
                                Masa berlaku lisensi perusahaan Anda telah berakhir atau sedang dinonaktifkan. Anda tidak dapat mengakses fitur operasional seperti pengelolaan kendaraan, log perjalanan, maupun servis.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button style={{ background: '#DC2626', color: '#FFF', padding: '0.75rem 2rem', borderRadius: '50px', border: 'none', fontSize: '1rem', fontWeight: '800', cursor: 'pointer', boxShadow: '0 4px 14px rgba(220, 38, 38, 0.4)' }}>
                                    Perbarui Langganan
                                </button>
                                <button style={{ background: '#FFF', color: '#DC2626', padding: '0.75rem 2rem', borderRadius: '50px', border: '1px solid #DC2626', fontSize: '1rem', fontWeight: '800', cursor: 'pointer' }}>
                                    Hubungi Bantuan
                                </button>
                            </div>
                        </div>
                    ) : (
                        /* ACTIVE LICENSE VIEW (STANDARD DASHBOARD) */
                        <>
                            {/* Top Bar */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>Dashboard Utama</h2>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>Pantau dan kelola seluruh aktivitas armada Anda.</p>
                                </div>
                            </div>

                            {/* 3 Metric Cards */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', flexShrink: 0 }}>
                                {/* Card 1 */}
                                <div style={{ background: '#F0FDF4', borderRadius: '16px', padding: '1rem', display: 'flex', flexDirection: 'column', border: '1px solid #BBF7D0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#065F46', fontWeight: '700', whiteSpace: 'nowrap' }}>Total Armada</span>
                                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#10B981', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                        </div>
                                    </div>
                                    
                                    <div style={{ marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                                        <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#064E3B', margin: 0, lineHeight: 1 }}>{totalArmada}</h3>
                                    </div>
                                    
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#047857', fontWeight: '700' }}>100%</span>
                                        {/* Simple line chart svg */}
                                        <svg width="32" height="16" viewBox="0 0 40 20" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="2 16 12 8 20 12 38 2"></polyline>
                                        </svg>
                                    </div>
                                </div>

                                {/* Card 2 */}
                                <div style={{ background: '#FEFCE8', borderRadius: '16px', padding: '1rem', display: 'flex', flexDirection: 'column', border: '1px solid #FEF08A', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#92400E', fontWeight: '700', whiteSpace: 'nowrap' }}>Dokumen Lengkap</span>
                                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#F59E0B', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                                        </div>
                                    </div>
                                    
                                    <div style={{ marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                                        <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#78350F', margin: 0, lineHeight: 1 }}>{dokumenLengkap}</h3>
                                    </div>
                                    
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#B45309', fontWeight: '700' }}>{docPercent}%</span>
                                        <div style={{ width: '100%', height: '4px', background: '#FDE047', borderRadius: '4px' }}>
                                            <div style={{ width: `${docPercent}%`, height: '100%', background: '#F59E0B', borderRadius: '4px' }}></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 3 */}
                                <div style={{ background: '#FFF7ED', borderRadius: '16px', padding: '1rem', display: 'flex', flexDirection: 'column', border: '1px solid #FFEDD5', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#9A3412', fontWeight: '700', whiteSpace: 'nowrap' }}>Sedang Servis</span>
                                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#F97316', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                        </div>
                                    </div>
                                    
                                    <div style={{ marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                                        <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#7C2D12', margin: 0, lineHeight: 1 }}>{sedangServis}</h3>
                                    </div>
                                    
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#C2410C', fontWeight: '700' }}>{servicePercent}%</span>
                                        <div style={{ width: '100%', height: '4px', background: '#FED7AA', borderRadius: '4px' }}>
                                            <div style={{ width: `${servicePercent}%`, height: '100%', background: '#F97316', borderRadius: '4px' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Large Banner Card */}
                            <div style={{ background: '#F1F5F9', borderRadius: '24px', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
                                <div style={{ zIndex: 10, maxWidth: '60%', position: 'relative' }}>
                                    <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1E293B', lineHeight: 1.3, margin: '0 0 0.5rem 0' }}>
                                        Kelola Seluruh Armada Anda <br/> dari satu tempat
                                    </h2>
                                    <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, lineHeight: 1.5 }}>
                                        Pantau penggunaan kendaraan, pengisian bahan bakar, hingga jadwal servis secara real-time.
                                    </p>
                                </div>
                                
                                {/* Abstract Decorative SVG inside Banner */}
                                <svg width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', right: '2rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.8, zIndex: 1 }}>
                                    <circle cx="100" cy="100" r="70" fill="#FFF" stroke="#E5E7EB" strokeWidth="4"/>
                                    <circle cx="100" cy="100" r="5" fill="#EF4444"/>
                                    <line x1="100" y1="100" x2="100" y2="50" stroke="#EF4444" strokeWidth="3" strokeLinecap="round"/>
                                    <line x1="100" y1="100" x2="130" y2="100" stroke="#111827" strokeWidth="3" strokeLinecap="round"/>
                                    <rect x="150" y="30" width="30" height="40" rx="4" fill="#FDE047" transform="rotate(15 150 30)"/>
                                    <rect x="20" y="140" width="40" height="30" rx="4" fill="#86EFAC" transform="rotate(-20 20 140)"/>
                                    <circle cx="170" cy="150" r="10" fill="#FCA5A5"/>
                                    <circle cx="40" cy="40" r="6" fill="#D8B4FE"/>
                                </svg>
                            </div>

                            {/* Header for Table */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', margin: 0, color: 'var(--text-primary)' }}>Log Perjalanan Terbaru</h3>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Minggu ini: {tripsThisWeek} Perjalanan &darr;</span>
                            </div>

                            {/* Real Log List */}
                            <div style={{ background: '#FFF', borderRadius: '24px', padding: '1.25rem', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                                
                                {recentTrips.length > 0 ? recentTrips.map((trip, index) => (
                                    <div key={trip.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: index !== recentTrips.length - 1 ? '1rem' : '0', borderBottom: index !== recentTrips.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: trip.status === 'Selesai' ? '#F8FAFC' : (trip.status === 'Sedang Jalan' ? '#F0FDF4' : '#FEF2F2'), color: trip.status === 'Selesai' ? '#64748B' : (trip.status === 'Sedang Jalan' ? '#10B981' : '#EF4444'), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                {trip.status === 'Selesai' ? (
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                                ) : trip.status === 'Sedang Jalan' ? (
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                                                ) : (
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                                                )}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1E293B' }}>{trip.vehicle?.plat_nomor || '-'} - {trip.tujuan}</div>
                                                <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '0.15rem' }}>{trip.user?.name || '-'} &bull; {trip.keperluan}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                            <span style={{ fontSize: '0.75rem', fontWeight: '700', color: trip.status === 'Selesai' ? '#64748B' : (trip.status === 'Sedang Jalan' ? '#10B981' : '#EF4444'), background: trip.status === 'Selesai' ? '#F1F5F9' : (trip.status === 'Sedang Jalan' ? '#D1FAE5' : '#FEE2E2'), padding: '0.2rem 0.6rem', borderRadius: '50px' }}>{trip.status}</span>
                                            <span style={{ fontSize: '0.7rem', color: '#94A3B8', marginTop: '0.4rem', fontWeight: '600' }}>
                                                {new Date(trip.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })}
                                            </span>
                                        </div>
                                    </div>
                                )) : (
                                    <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8', fontSize: '0.85rem' }}>Belum ada log perjalanan tercatat.</div>
                                )}
                            </div>
                        </>
                    )}
                </div>

                {/* RIGHT SIDEBAR */}
                {isAdmin && user?.company && (
                    <div style={{ width: '320px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem', alignSelf: 'flex-start' }}>
                        
                        {/* Company Profile Card */}
                        <div style={{ background: '#FFEDD5', borderRadius: '32px', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative', paddingBottom: '1.5rem' }}>
                            {/* Company Profile Header */}
                            <div style={{ padding: '2rem 1.5rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ color: '#C2410C' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                </div>
                                <div style={{ flex: 1, textAlign: 'center', padding: '0 0.5rem' }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#9A3412', textTransform: 'uppercase' }}>Akun Perusahaan</div>
                                    <div style={{ fontSize: '1rem', fontWeight: '800', color: '#7C2D12' }}>{user.company.nama_perusahaan}</div>
                                </div>
                                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', color: '#F97316' }}>
                                    {user.company.nama_perusahaan.charAt(0).toUpperCase()}
                                </div>
                            </div>

                            {/* Company Details / Info List */}
                            <div style={{ padding: '0 1.5rem', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ background: '#FFF8F1', padding: '1.25rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FFF', color: '#EA580C', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', color: '#9A3412', fontWeight: '700' }}>Email</div>
                                            <div style={{ fontSize: '0.85rem', color: '#431407', fontWeight: '700' }}>{user.company.email || '-'}</div>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FFF', color: '#EA580C', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', color: '#9A3412', fontWeight: '700' }}>Telepon</div>
                                            <div style={{ fontSize: '0.85rem', color: '#431407', fontWeight: '700' }}>{user.company.telepon || '-'}</div>
                                        </div>
                                    </div>
                                    
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FFF', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', color: '#9A3412', fontWeight: '700' }}>Status Lisensi</div>
                                            <div style={{ fontSize: '0.85rem', fontWeight: '800', textTransform: 'capitalize' }}>
                                                {user.company.status === 'Aktif' ? (
                                                    <span style={{ color: '#059669' }}>Active / Lunas</span>
                                                ) : user.company.status === 'suspended' ? (
                                                    <span style={{ color: '#D97706' }}>Ditangguhkan</span>
                                                ) : (
                                                    <span style={{ color: '#DC2626' }}>Nonaktif</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Upgrade Button Card */}
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <button style={{ width: '100%', padding: '1.25rem', background: '#BC4110', color: '#FFF', borderRadius: '16px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', boxShadow: '0 8px 20px rgba(188,65,16,0.3)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span style={{ fontSize: '1.5rem' }}>👑</span>
                                    <div style={{ textAlign: 'left' }}>
                                        <div style={{ fontSize: '1rem', fontWeight: '800' }}>Tingkatkan Paket (Pro)</div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '600', opacity: 0.9 }}>Buka fitur laporan lanjutan</div>
                                    </div>
                                </div>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6"></polyline></svg>
                            </button>
                        </div>

                        {/* Riwayat Pengisian Bahan Bakar Card - ONLY FOR ACTIVE COMPANIES */}
                        {isCompanyActive && (
                            <div style={{ background: '#FFF', borderRadius: '24px', padding: '1.25rem', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#FEF3C7', color: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path></svg>
                                    </div>
                                    <h3 style={{ fontSize: '0.9rem', fontWeight: '800', color: '#1E293B', margin: 0, lineHeight: 1.2 }}>Riwayat Pengisian <br/> Bahan Bakar</h3>
                                </div>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {recentFuelLogs.length > 0 ? recentFuelLogs.map((log) => (
                                        <div key={log.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.75rem', background: '#F8FAFC', borderRadius: '12px', border: '1px solid #F1F5F9' }}>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B', marginTop: '6px' }}></div>
                                            <div>
                                                <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#334155' }}>{log.vehicle?.plat_nomor || '-'}</div>
                                                <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{log.liter}L &bull; {log.fuel_type?.nama_bbm || '-'}</div>
                                            </div>
                                            <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginLeft: 'auto', fontWeight: '600' }}>
                                                {new Date(log.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })}
                                            </div>
                                        </div>
                                    )) : (
                                        <div style={{ padding: '1rem', textAlign: 'center', color: '#94A3B8', fontSize: '0.75rem' }}>Belum ada log pengisian BBM.</div>
                                    )}
                                </div>
                                
                                <Link href={route('fuel-logs.index')} style={{ display: 'block', width: '100%', padding: '0.6rem', background: '#F1F5F9', color: '#475569', borderRadius: '12px', border: 'none', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer', textAlign: 'center', textDecoration: 'none' }}>
                                    Lihat Semua Riwayat
                                </Link>
                            </div>
                        )}
                    </div>
                )}

                {/* If Not Admin, render a minimal placeholder sidebar or generic dashboard */}
                {!isAdmin && (
                    <div style={{ width: '320px', flexShrink: 0, background: '#FFF', borderRadius: '32px', display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '1.5rem', border: '1px solid var(--border)' }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '800', margin: '0 0 1rem 0', color: 'var(--text-primary)' }}>Statistik Cepat</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Akses data terbatas sesuai role Anda.</p>
                    </div>
                )}
            </div>

        </AuthenticatedLayout>
    );
}
