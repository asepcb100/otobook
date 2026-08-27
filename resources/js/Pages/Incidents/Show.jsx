import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Show({ incident }) {
    const { auth } = usePage().props;
    const isSuperAdmin = auth.user?.role?.nama_role === 'Super Admin';
    const [activeImage, setActiveImage] = useState(incident.foto && incident.foto.length > 0 ? incident.foto[0] : null);

    const getKeparahanStyle = (keparahan) => {
        switch (keparahan) {
            case 'berat': return { bg: '#FEF2F2', text: '#DC2626' }; 
            case 'sedang': return { bg: '#FFFBEB', text: '#D97706' }; 
            default: return { bg: '#F3F4F6', text: '#4B5563' }; 
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'selesai': return { bg: '#ECFDF5', text: '#059669' }; 
            case 'diproses': return { bg: '#EFF6FF', text: '#2563EB' }; 
            case 'diajukan': return { bg: '#FFFBEB', text: '#D97706' }; 
            case 'ditolak': return { bg: '#FEF2F2', text: '#DC2626' }; 
            default: return { bg: '#F3F4F6', text: '#6B7280' }; 
        }
    };

    const keparahanStyle = getKeparahanStyle(incident.keparahan);
    const statusStyle = getStatusStyle(incident.status_klaim);

    const formatCurrency = (amount) => {
        if (!amount) return '-';
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Insiden Kendaraan ${incident.vehicle?.plat_nomor} — FleetMonitor`} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>Rincian Insiden</h2>
                                <span style={{ background: statusStyle.bg, color: statusStyle.text, padding: '0.3rem 0.8rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: '800' }}>
                                    {incident.status_klaim.replace('_', ' ').toUpperCase()}
                                </span>
                                <span style={{ background: keparahanStyle.bg, color: keparahanStyle.text, padding: '0.3rem 0.8rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: '800' }}>
                                    {incident.keparahan.toUpperCase()}
                                </span>
                            </div>
                            <p className="banner-subtext" style={{ margin: 0 }}>Laporan kejadian pada tanggal {new Date(incident.tanggal_kejadian).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', gap: '0.75rem' }}>
                            <Link href={route('incidents.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                            {!isSuperAdmin && (
                                <Link href={route('incidents.edit', incident.id)} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 6px rgba(16, 185, 129, 0.2)' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                    Edit Laporan
                                </Link>
                            )}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', alignItems: 'flex-start' }}>
                        
                        {/* Kiri: Info Insiden */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            
                            <div className="assignments-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', margin: 0 }}>Informasi Umum</h3>
                                
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Kendaraan Terlibat</div>
                                        {incident.vehicle ? (
                                            <Link href={route('vehicles.show', incident.vehicle_id)} style={{ fontWeight: '800', fontSize: '1.1rem', color: 'var(--brand)', textDecoration: 'none' }}>
                                                {incident.vehicle.plat_nomor}
                                            </Link>
                                        ) : (
                                            <span style={{ color: '#9CA3AF', fontWeight: '600' }}>Kendaraan Dihapus</span>
                                        )}
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                                            {incident.vehicle ? `${incident.vehicle.merk} ${incident.vehicle.model}` : '-'}
                                        </div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Pelapor / Pengemudi</div>
                                        <div style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--text-primary)' }}>
                                            {incident.user ? incident.user.name : 'Sistem'}
                                        </div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Tanggal & Lokasi</div>
                                        <div style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--text-primary)' }}>
                                            {new Date(incident.tanggal_kejadian).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                                            Lokasi: {incident.lokasi || '-'}
                                        </div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Estimasi Biaya / Kerugian</div>
                                        <div style={{ fontWeight: '800', fontSize: '1.1rem', color: '#DC2626' }}>
                                            {formatCurrency(incident.biaya_kerugian)}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="assignments-panel" style={{ padding: '2rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', margin: 0, marginBottom: '1rem' }}>Kronologi Kejadian</h3>
                                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6', whiteSpace: 'pre-wrap', margin: 0 }}>
                                    {incident.deskripsi || <span style={{ fontStyle: 'italic', color: '#9CA3AF' }}>Tidak ada deskripsi atau kronologi yang dicatat.</span>}
                                </p>
                            </div>
                        </div>

                        {/* Kanan: Galeri Foto */}
                        <div style={{ width: '400px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="assignments-panel" style={{ padding: '1.5rem', background: '#0F172A', color: '#FFF' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                    <h3 style={{ fontSize: '1rem', fontWeight: '800', margin: 0, color: '#FFF' }}>Bukti Foto Kejadian</h3>
                                </div>

                                {incident.foto && incident.foto.length > 0 ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {/* Main Photo Viewer */}
                                        <div style={{ width: '100%', height: '250px', borderRadius: '12px', overflow: 'hidden', background: '#1E293B', border: '1px solid #334155' }}>
                                            {activeImage ? (
                                                <img src={`/storage/${activeImage}`} alt="Foto Insiden" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                            ) : null}
                                        </div>
                                        
                                        {/* Thumbnails */}
                                        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                                            {incident.foto.map((path, idx) => (
                                                <button 
                                                    key={idx}
                                                    onClick={() => setActiveImage(path)}
                                                    style={{ 
                                                        width: '60px', height: '60px', 
                                                        flexShrink: 0, 
                                                        borderRadius: '8px', 
                                                        overflow: 'hidden', 
                                                        padding: 0, 
                                                        border: activeImage === path ? '2px solid #38BDF8' : '2px solid transparent',
                                                        cursor: 'pointer',
                                                        background: '#1E293B'
                                                    }}
                                                >
                                                    <img src={`/storage/${path}`} alt={`Thumbnail ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{ padding: '3rem 0', textAlign: 'center', border: '1px dashed #334155', borderRadius: '12px' }}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" style={{ marginBottom: '0.5rem' }}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                        <div style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: '600' }}>Tidak ada foto dilampirkan</div>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
            </div>
        </AuthenticatedLayout>
    );
}
