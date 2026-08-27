import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ auth, fuelLog }) {
    const efisiensi = (fuelLog.km && fuelLog.liter > 0) ? (fuelLog.km / fuelLog.liter).toFixed(2) : '-';

    return (
        <AuthenticatedLayout>
            <Head title={`Detail BBM - ${fuelLog.vehicle.plat_nomor}`} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '1000px', margin: '0 auto' }}>
                <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginTop: '1rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Detail Pengisian BBM</h2>
                        <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>
                            Rincian data pengisian bahan bakar armada {fuelLog.vehicle.plat_nomor}.
                        </p>
                    </div>
                    <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Link href={route('fuel-logs.index')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '700' }}>
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                            Kembali
                        </Link>
                        <span style={{ color: 'var(--border)' }}>|</span>
                        <Link href={route('fuel-logs.edit', fuelLog.id)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#EFF6FF', color: '#2563EB', padding: '0.5rem 1rem', borderRadius: '8px', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '700' }}>
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                            Edit
                        </Link>
                    </div>
                </div>

                <div className="assignments-panel" style={{ background: '#FFF', borderRadius: '16px', border: '1px solid var(--border)', overflow: 'hidden' }}>
                    
                    {/* Header Section */}
                    <div style={{ background: 'linear-gradient(to right, var(--brand), var(--brand-dark))', padding: '2rem', color: '#FFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 style={{ fontSize: '2rem', fontWeight: '900', margin: '0 0 0.25rem 0' }}>{fuelLog.vehicle.plat_nomor}</h3>
                            <p style={{ opacity: 0.9, margin: 0, fontSize: '0.9rem', fontWeight: '600' }}>{fuelLog.vehicle.merk} {fuelLog.vehicle.model}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700', opacity: 0.9 }}>Total Biaya</p>
                            <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: '900' }}>Rp {new Intl.NumberFormat('id-ID').format(fuelLog.total_biaya)}</p>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                        
                        {/* Kiri: Info Utama */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', background: '#F9FAFB', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                <div>
                                    <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', margin: '0 0 0.5rem 0', fontWeight: '700' }}>Tanggal</p>
                                    <p style={{ margin: 0, fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                        {new Date(fuelLog.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', margin: '0 0 0.5rem 0', fontWeight: '700' }}>Jenis BBM</p>
                                    <p style={{ margin: 0, fontWeight: '800', color: 'var(--brand)', fontSize: '0.9rem' }}>
                                        {fuelLog.fuel_type.nama}
                                    </p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', margin: '0 0 0.5rem 0', fontWeight: '700' }}>Odometer</p>
                                    <p style={{ margin: 0, fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                        {new Intl.NumberFormat('id-ID').format(fuelLog.km)} KM
                                    </p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', margin: '0 0 0.5rem 0', fontWeight: '700' }}>Input Oleh</p>
                                    <p style={{ margin: 0, fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                        {fuelLog.user.name}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--brand)' }}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                                    Rincian Pengisian
                                </h4>
                                <div style={{ border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                        <tbody>
                                            <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Volume BBM</td>
                                                <td style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '800' }}>{fuelLog.liter} Liter</td>
                                            </tr>
                                            <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Harga per Liter</td>
                                                <td style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '700' }}>Rp {new Intl.NumberFormat('id-ID').format(fuelLog.harga_per_liter)}</td>
                                            </tr>
                                            <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--brand-light)' }}>
                                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--brand-dark)', fontWeight: '800' }}>Estimasi Efisiensi</td>
                                                <td style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.9rem', color: 'var(--brand)', fontWeight: '800' }}>{efisiensi} KM/L</td>
                                            </tr>
                                            <tr>
                                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Lokasi SPBU</td>
                                                <td style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '700' }}>{fuelLog.lokasi_spbu || '-'}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {fuelLog.catatan && (
                                <div>
                                    <h4 style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', margin: '0 0 0.5rem 0' }}>Catatan</h4>
                                    <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '12px', padding: '1rem', color: '#92400E', fontSize: '0.85rem', fontWeight: '600' }}>
                                        {fuelLog.catatan}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Kanan: Lampiran Struk */}
                        <div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--brand)' }}><path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                                Foto Struk
                            </h4>
                            
                            {fuelLog.foto_struk ? (
                                <div style={{ border: '2px dashed var(--border)', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
                                    <img 
                                        src={`/storage/${fuelLog.foto_struk}`} 
                                        alt="Struk BBM" 
                                        style={{ width: '100%', height: 'auto', display: 'block' }}
                                    />
                                    <div style={{ padding: '1rem', textAlign: 'center', background: '#F9FAFB', borderTop: '1px solid var(--border)' }}>
                                        <a 
                                            href={`/storage/${fuelLog.foto_struk}`} 
                                            target="_blank" 
                                            rel="noreferrer"
                                            style={{ display: 'inline-block', background: 'var(--brand)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '8px', textDecoration: 'none', fontWeight: '700', fontSize: '0.85rem' }}
                                        >
                                            Lihat Penuh
                                        </a>
                                    </div>
                                </div>
                            ) : (
                                <div style={{ background: '#F9FAFB', border: '2px dashed var(--border)', borderRadius: '12px', padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>Tidak ada foto struk yang dilampirkan.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
