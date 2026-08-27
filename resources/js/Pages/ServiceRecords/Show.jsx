import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Show({ serviceRecord }) {
    const { auth } = usePage().props;
    
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Detail Servis - ${serviceRecord.vehicle.plat_nomor} — FleetMonitor`} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    {/* Header Row */}
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Detail Riwayat Servis</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Invoice dan catatan perbaikan kendaraan.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', gap: '0.75rem' }}>
                            <Link href={route('service-records.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                            {!auth.user?.role?.nama_role === 'Super Admin' || auth.user?.role?.nama_role !== 'Super Admin' ? (
                                <Link href={route('service-records.edit', serviceRecord.id)} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                    Edit Servis
                                </Link>
                            ) : null}
                        </div>
                    </div>

                    <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                        
                        {/* Vehicle & Top Info Header */}
                        <div style={{ padding: '2rem 2.5rem', background: '#F8FAFC', borderBottom: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB', flexShrink: 0 }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0' }}>{serviceRecord.vehicle.plat_nomor}</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0', fontWeight: '600' }}>{serviceRecord.vehicle.merk} {serviceRecord.vehicle.model}</p>
                                </div>
                            </div>
                            
                            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                                <div>
                                    <p style={{ fontSize: '0.75rem', fontWeight: '800', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Tanggal Servis</p>
                                    <p style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)' }}>{new Date(serviceRecord.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', fontWeight: '800', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Odometer</p>
                                    <p style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)' }}>{serviceRecord.km.toLocaleString('id-ID')} KM</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', fontWeight: '800', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>Kategori</p>
                                    <span style={{ 
                                        background: serviceRecord.jenis_servis === 'rutin' ? '#EFF6FF' : (serviceRecord.jenis_servis === 'darurat' ? '#FEF2F2' : '#F5F3FF'), 
                                        color: serviceRecord.jenis_servis === 'rutin' ? '#2563EB' : (serviceRecord.jenis_servis === 'darurat' ? '#DC2626' : '#7C3AED'), 
                                        padding: '0.3rem 0.8rem', 
                                        borderRadius: '50px', 
                                        fontSize: '0.75rem', 
                                        fontWeight: '800',
                                        textTransform: 'uppercase'
                                    }}>
                                        {serviceRecord.jenis_servis.replace('_', ' ')}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Main Grid Content */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '0' }}>
                            
                            {/* Left Side: Info & Notes */}
                            <div style={{ padding: '2rem 2.5rem', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                
                                {/* Workshop Info */}
                                <div>
                                    <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Informasi Bengkel</h4>
                                    <div style={{ background: '#FFF', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.25rem' }}>
                                        <p style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{serviceRecord.workshop ? serviceRecord.workshop.nama : 'Bengkel Luar'}</p>
                                        
                                        {serviceRecord.workshop?.telepon && (
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: '600' }}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                                {serviceRecord.workshop.telepon}
                                            </div>
                                        )}
                                        {serviceRecord.workshop?.alamat && (
                                            <p style={{ fontSize: '0.85rem', color: '#6B7280', margin: '0' }}>{serviceRecord.workshop.alamat}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Notes */}
                                {serviceRecord.catatan && (
                                    <div>
                                        <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Catatan / Keluhan</h4>
                                        <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: '16px', padding: '1.25rem', color: '#9A3412', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                            {serviceRecord.catatan}
                                        </div>
                                    </div>
                                )}

                                {/* Attachments & Dokumentasi */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                                    {/* Nota */}
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6B7280', marginBottom: '1rem' }}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                            <h4 style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.05em', margin: 0 }}>FOTO NOTA / INVOICE</h4>
                                        </div>
                                        {serviceRecord.file_notas && serviceRecord.file_notas.length > 0 ? (
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                                                {serviceRecord.file_notas.map((path, idx) => (
                                                    <a key={`nota-${idx}`} href={`/storage/${path}`} target="_blank" rel="noreferrer" className="gallery-item group" style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)', display: 'block' }}>
                                                        <img src={`/storage/${path}`} alt={`Nota ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                        <div className="gallery-actions" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.2s' }}>
                                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6"></path><path d="M9 21H3v-6"></path><path d="M21 3l-7 7"></path><path d="M3 21l7-7"></path></svg>
                                                            </div>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        ) : (
                                            <div style={{ padding: '1rem', background: '#F9FAFB', border: '1px dashed var(--border)', borderRadius: '12px', textAlign: 'center', color: '#9CA3AF', fontSize: '0.85rem' }}>
                                                Tidak ada foto nota/invoice yang dilampirkan.
                                            </div>
                                        )}
                                    </div>

                                    {/* Dokumentasi */}
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6B7280', marginBottom: '1rem' }}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                            <h4 style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.05em', margin: 0 }}>FOTO DOKUMENTASI</h4>
                                        </div>
                                        {serviceRecord.dokumentasi && serviceRecord.dokumentasi.length > 0 ? (
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                                                {serviceRecord.dokumentasi.map((path, idx) => (
                                                    <a key={`dok-${idx}`} href={`/storage/${path}`} target="_blank" rel="noreferrer" className="gallery-item group" style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)', display: 'block' }}>
                                                        <img src={`/storage/${path}`} alt={`Dokumentasi ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                        <div className="gallery-actions" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.2s' }}>
                                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6"></path><path d="M9 21H3v-6"></path><path d="M21 3l-7 7"></path><path d="M3 21l7-7"></path></svg>
                                                            </div>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        ) : (
                                            <div style={{ padding: '1rem', background: '#F9FAFB', border: '1px dashed var(--border)', borderRadius: '12px', textAlign: 'center', color: '#9CA3AF', fontSize: '0.85rem' }}>
                                                Tidak ada foto dokumentasi yang dilampirkan.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: Service Items Table */}
                            <div style={{ padding: '2rem 2.5rem' }}>
                                <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Rincian Perbaikan & Sparepart</h4>
                                
                                <div style={{ border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                        <thead>
                                            <tr style={{ background: '#F9FAFB', borderBottom: '1px solid var(--border)' }}>
                                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Item Komponen</th>
                                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'right' }}>Biaya</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {serviceRecord.items && serviceRecord.items.length > 0 ? (
                                                serviceRecord.items.map((item, i) => (
                                                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                                                        <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>{item.nama_komponen}</td>
                                                        <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)', textAlign: 'right' }}>{formatCurrency(item.biaya)}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="2" style={{ padding: '2rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                                                        Tidak ada rincian item. Biaya diisi secara total.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                            <tr style={{ background: '#0F172A', color: '#FFF' }}>
                                                <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Biaya Keseluruhan</td>
                                                <td style={{ padding: '1.25rem 1.5rem', fontSize: '1.25rem', fontWeight: '800', color: '#34D399', textAlign: 'right' }}>{formatCurrency(serviceRecord.biaya)}</td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                        </div>

                    </div>

                    <style>{`
                        .gallery-item:hover .gallery-actions {
                            opacity: 1 !important;
                        }
                    `}</style>

            </div>
        </AuthenticatedLayout>
    );
}
