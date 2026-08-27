import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Detail({ company, vehicles }) {
    // Flatten documents from all vehicles
    const allDocuments = vehicles.flatMap(v => 
        (v.documents || []).map(doc => ({ ...doc, vehicle_plat: v.plat_nomor, vehicle_merk: v.merk }))
    );

    return (
        <AuthenticatedLayout>
            <Head title={`Detail Perusahaan - ${company.nama_perusahaan}`} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    {/* Header Row */}
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Detail Klien</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Tinjauan lengkap profil perusahaan, armada, dan dokumen legalitas.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                            <Link href={route('company.show')} style={{ color: 'var(--text-secondary)', textDecoration: 'none', background: '#F3F4F6', padding: '0.5rem 1rem', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                        </div>
                    </div>

                    {/* Section 1: Company Profile */}
                    <div className="assignments-panel" style={{ padding: '2.5rem 3rem' }}>
                        <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <div style={{ background: '#FEE2E2', padding: '0.5rem', borderRadius: '10px', display: 'flex' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C53030" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                            </div>
                            Data Perusahaan
                        </h4>
                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                            {company.logo ? (
                                <img src={`/storage/${company.logo}`} alt="Logo Perusahaan" style={{ width: '100px', height: '100px', borderRadius: '16px', objectFit: 'cover', border: '3px solid #FFF', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
                            ) : (
                                <div style={{ width: '100px', height: '100px', borderRadius: '16px', background: 'linear-gradient(135deg, #C53030, #F56565)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: '900', border: '3px solid #FFF', boxShadow: '0 4px 12px rgba(197,48,48,0.2)' }}>
                                    {company.nama_perusahaan ? company.nama_perusahaan.charAt(0).toUpperCase() : 'C'}
                                </div>
                            )}
                            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Nama Perusahaan</label>
                                    <div style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)' }}>{company.nama_perusahaan}</div>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Email</label>
                                    <div style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-primary)' }}>{company.email || '-'}</div>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Telepon</label>
                                    <div style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-primary)' }}>{company.telepon || '-'}</div>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Alamat</label>
                                    <div style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-primary)' }}>{company.alamat || '-'}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Vehicles */}
                    <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                        <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)' }}>
                            <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <div style={{ background: '#E0E7FF', padding: '0.5rem', borderRadius: '10px', display: 'flex' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                </div>
                                Data Armada ({vehicles.length})
                            </h4>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>No</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Plat Nomor</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Kendaraan</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Jenis</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {vehicles.map((v, index) => (
                                    <tr key={v.id} className="zebra-table-row">
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '700' }}>{index + 1}</td>
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '800' }}>{v.plat_nomor}</td>
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{v.merk} {v.model} ({v.tahun})</td>
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{v.jenis}</td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <span style={{ background: v.status === 'Aktif' ? '#D1FAE5' : '#FEE2E2', color: v.status === 'Aktif' ? '#065F46' : '#991B1B', padding: '0.2rem 0.6rem', borderRadius: '50px', fontSize: '0.7rem', fontWeight: '800' }}>
                                                {v.status || 'Aktif'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {vehicles.length === 0 && (
                                    <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Tidak ada data armada.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Section 3: Legal Documents */}
                    <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                        <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)' }}>
                            <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <div style={{ background: '#FEF3C7', padding: '0.5rem', borderRadius: '10px', display: 'flex' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                </div>
                                Data Dokumen Legalitas ({allDocuments.length})
                            </h4>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>No</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Plat Nomor</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Jenis Dokumen</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Masa Berlaku</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allDocuments.map((doc, index) => {
                                    const isExpired = new Date(doc.tanggal_expired) < new Date();
                                    return (
                                        <tr key={doc.id || index} className="zebra-table-row">
                                            <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '700' }}>{index + 1}</td>
                                            <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '800' }}>
                                                {doc.vehicle_plat} <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: '500' }}>({doc.vehicle_merk})</span>
                                            </td>
                                            <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>{doc.jenis_dokumen || doc.nama_dokumen || 'Dokumen'}</td>
                                            <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{doc.tanggal_expired || '-'}</td>
                                            <td style={{ padding: '0.6rem 1.5rem' }}>
                                                <span style={{ background: isExpired ? '#FEE2E2' : '#D1FAE5', color: isExpired ? '#991B1B' : '#065F46', padding: '0.2rem 0.6rem', borderRadius: '50px', fontSize: '0.7rem', fontWeight: '800' }}>
                                                    {isExpired ? 'Expired' : 'Valid'}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {allDocuments.length === 0 && (
                                    <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Tidak ada data dokumen.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
            </div>
        </AuthenticatedLayout>
    );
}
