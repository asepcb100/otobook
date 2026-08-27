import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Show({ workshop }) {
    const { auth } = usePage().props;
    const isSuperAdmin = auth.user?.role?.nama_role === 'Super Admin';
    const serviceRecords = workshop.service_records || [];

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Detail Bengkel: ${workshop.nama} — FleetMonitor`} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    {/* Header Row */}
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Detail Bengkel</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Informasi lengkap tentang bengkel dan riwayat servis armada di bengkel ini.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', gap: '0.75rem' }}>
                            <Link href={route('workshops.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                            {!isSuperAdmin && (
                                <Link href={route('workshops.edit', workshop.id)} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                    Edit Bengkel
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Workshop Info Panel */}
                    <div className="assignments-panel" style={{ padding: '2rem 2.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '2rem' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--brand)' }}>
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                            </div>
                            <div style={{ flex: 1 }}>
                                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Mitra Bengkel</span>
                                <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0.25rem 0 0.5rem 0' }}>
                                    {workshop.nama}
                                </h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{ 
                                        background: workshop.kategori === 'resmi' ? '#EFF6FF' : (workshop.kategori === 'spesialis' ? '#F5F3FF' : '#F3F4F6'), 
                                        color: workshop.kategori === 'resmi' ? '#2563EB' : (workshop.kategori === 'spesialis' ? '#7C3AED' : '#4B5563'), 
                                        padding: '0.35rem 1rem', 
                                        borderRadius: '50px', 
                                        fontSize: '0.8rem', 
                                        fontWeight: '800' 
                                    }}>
                                        Kategori: {workshop.kategori.charAt(0).toUpperCase() + workshop.kategori.slice(1)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', marginBottom: '1.5rem' }} />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem' }}>
                                <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}>
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Telepon</label>
                                    <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: '600' }}>{workshop.telepon || 'Tidak tersedia'}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem' }}>
                                <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}>
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Alamat Bengkel</label>
                                    <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: '600' }}>{workshop.alamat || 'Tidak tersedia'}</div>
                                </div>
                            </div>
                        </div>

                        {workshop.catatan && (
                            <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280', flexShrink: 0 }}>
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Catatan Tambahan</label>
                                    <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.6', background: '#F9FAFB', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                        {workshop.catatan}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Service Records Section */}
                    <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden', marginTop: '0.5rem' }}>
                        <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                                </div>
                                <div>
                                    <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Riwayat Servis Kendaraan</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Terdapat {serviceRecords.length} catatan servis di bengkel ini.</div>
                                </div>
                            </div>
                        </div>

                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Tanggal</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Kendaraan</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Jenis Servis</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Odometer</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Total Biaya</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {serviceRecords.map((record) => (
                                    <tr key={record.id} className="zebra-table-row">
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <div style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '0.85rem' }}>
                                                {new Date(record.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                                            </div>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            {record.vehicle ? (
                                                <>
                                                    <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.85rem' }}>
                                                        {record.vehicle.merk} {record.vehicle.model}
                                                    </div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                                                        {record.vehicle.plat_nomor}
                                                    </div>
                                                </>
                                            ) : (
                                                <span style={{ color: '#9CA3AF' }}>Kendaraan terhapus</span>
                                            )}
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <span style={{ 
                                                background: record.jenis_servis === 'rutin' ? '#EFF6FF' : (record.jenis_servis === 'darurat' ? '#FEF2F2' : '#F5F3FF'), 
                                                color: record.jenis_servis === 'rutin' ? '#2563EB' : (record.jenis_servis === 'darurat' ? '#DC2626' : '#7C3AED'), 
                                                padding: '0.2rem 0.6rem', 
                                                borderRadius: '50px', 
                                                fontSize: '0.7rem', 
                                                fontWeight: '800' 
                                            }}>
                                                {record.jenis_servis.replace('_', ' ').toUpperCase()}
                                            </span>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                                                {record.km ? `${record.km.toLocaleString('id-ID')} KM` : '-'}
                                            </div>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <div style={{ fontSize: '0.85rem', color: '#059669', fontWeight: '800' }}>
                                                {formatCurrency(record.biaya || 0)}
                                            </div>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', textAlign: 'right' }}>
                                            <Link href={route('service-records.show', record.id)} style={{ padding: '0.4rem', color: '#6B7280', background: '#F3F4F6', borderRadius: '8px', display: 'inline-flex' }}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                                {serviceRecords.length === 0 && (
                                    <tr>
                                        <td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.5 }}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                                                <span>Belum ada riwayat servis tercatat di bengkel ini.</span>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

            </div>
        </AuthenticatedLayout>
    );
}
