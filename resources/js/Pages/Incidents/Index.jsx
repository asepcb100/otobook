import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import Swal from 'sweetalert2';

export default function Index({ incidents }) {
    const { auth } = usePage().props;
    const isSuperAdmin = auth.user?.role?.nama_role === 'Super Admin';
    const [search, setSearch] = useState('');

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus Laporan Insiden?',
            text: 'Data insiden, kronologi, dan foto bukti akan dihapus permanen. Lanjutkan?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Ya, Hapus',
            cancelButtonText: 'Batal',
            customClass: {
                popup: 'custom-swal-popup',
                title: 'custom-swal-title',
                htmlContainer: 'custom-swal-text',
                confirmButton: 'custom-swal-confirm',
                cancelButton: 'custom-swal-cancel',
                icon: 'custom-swal-icon',
                actions: 'custom-swal-actions'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('incidents.destroy', id), {
                    onSuccess: () => {
                        Swal.fire({
                            toast: true,
                            position: 'top-end',
                            icon: 'success',
                            title: 'Laporan insiden dihapus.',
                            showConfirmButton: false,
                            timer: 3000,
                            timerProgressBar: true,
                            customClass: {
                                popup: 'custom-toast-popup',
                                title: 'custom-toast-title'
                            }
                        });
                    }
                });
            }
        });
    };

    const formatCurrency = (amount) => {
        if (!amount) return '-';
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
    };

    const filteredRecords = incidents.filter(r => 
        (r.vehicle?.plat_nomor || '').toLowerCase().includes(search.toLowerCase()) || 
        (r.lokasi || '').toLowerCase().includes(search.toLowerCase()) ||
        (r.jenis_insiden || '').toLowerCase().includes(search.toLowerCase())
    );

    const getKeparahanStyle = (keparahan) => {
        switch (keparahan) {
            case 'berat': return { bg: '#FEF2F2', text: '#DC2626' }; // Red
            case 'sedang': return { bg: '#FFFBEB', text: '#D97706' }; // Amber
            default: return { bg: '#F3F4F6', text: '#4B5563' }; // Gray
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'selesai': return { bg: '#ECFDF5', text: '#059669' }; // Green
            case 'diproses': return { bg: '#EFF6FF', text: '#2563EB' }; // Blue
            case 'diajukan': return { bg: '#FFFBEB', text: '#D97706' }; // Amber
            case 'ditolak': return { bg: '#FEF2F2', text: '#DC2626' }; // Red
            default: return { bg: '#F3F4F6', text: '#6B7280' }; // Gray
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Insiden & Klaim — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Insiden & Klaim</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Pantau riwayat kecelakaan, tilang, dan status klaim asuransi armada.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                            <span>/</span>
                            <span style={{ color: 'var(--button-bg)' }}>Insiden & Klaim</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ position: 'relative' }}>
                            <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: '#9CA3AF' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input 
                                type="text" 
                                placeholder="Cari kendaraan atau lokasi..." 
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '50px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.85rem', width: '300px' }}
                            />
                        </div>
                        {!isSuperAdmin && (
                            <Link href={route('incidents.create')} style={{ background: '#DC2626', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 6px rgba(220, 38, 38, 0.2)' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                Lapor Insiden
                            </Link>
                        )}
                    </div>

                    <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', width: '50px', textAlign: 'center' }}>No</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Kejadian</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Kendaraan</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Jenis & Lokasi</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'center' }}>Keparahan</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'center' }}>Klaim Asuransi</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredRecords.map((record, index) => {
                                    const keparahanStyle = getKeparahanStyle(record.keparahan);
                                    const statusStyle = getStatusStyle(record.status_klaim);
                                    
                                    return (
                                        <tr key={record.id} className="zebra-table-row">
                                            <td style={{ padding: '0.6rem 1.5rem', textAlign: 'center' }}>
                                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                                                    {index + 1}
                                                </div>
                                            </td>
                                            <td style={{ padding: '0.6rem 1.5rem' }}>
                                                <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                                    {new Date(record.tanggal_kejadian).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                                                </div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                                    {record.user ? record.user.name : 'Sistem'}
                                                </div>
                                            </td>
                                            <td style={{ padding: '0.6rem 1.5rem' }}>
                                                {record.vehicle ? (
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                        <div>
                                                            <div style={{ fontWeight: '800', color: 'var(--brand)', fontSize: '0.9rem' }}>{record.vehicle.plat_nomor}</div>
                                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{record.vehicle.merk} {record.vehicle.model}</div>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <span style={{ color: '#9CA3AF' }}>Kendaraan terhapus</span>
                                                )}
                                            </td>
                                            <td style={{ padding: '0.6rem 1.5rem' }}>
                                                <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.85rem' }}>{record.jenis_insiden.replace('_', ' ').toUpperCase()}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{record.lokasi || '-'}</div>
                                            </td>
                                            <td style={{ padding: '0.6rem 1.5rem', textAlign: 'center' }}>
                                                <span style={{ 
                                                    background: keparahanStyle.bg, 
                                                    color: keparahanStyle.text, 
                                                    padding: '0.3rem 0.8rem', 
                                                    borderRadius: '50px', 
                                                    fontSize: '0.75rem', 
                                                    fontWeight: '800' 
                                                }}>
                                                    {record.keparahan.toUpperCase()}
                                                </span>
                                            </td>
                                            <td style={{ padding: '0.6rem 1.5rem', textAlign: 'center' }}>
                                                <span style={{ 
                                                    background: statusStyle.bg, 
                                                    color: statusStyle.text, 
                                                    padding: '0.3rem 0.8rem', 
                                                    borderRadius: '50px', 
                                                    fontSize: '0.75rem', 
                                                    fontWeight: '800' 
                                                }}>
                                                    {record.status_klaim.replace('_', ' ').toUpperCase()}
                                                </span>
                                                {record.biaya_kerugian > 0 && (
                                                    <div style={{ fontSize: '0.7rem', color: '#6B7280', marginTop: '0.4rem', fontWeight: '700' }}>
                                                        {formatCurrency(record.biaya_kerugian)}
                                                    </div>
                                                )}
                                            </td>
                                            <td style={{ padding: '0.6rem 1.5rem', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                    <Link href={route('incidents.show', record.id)} style={{ padding: '0.4rem', color: '#6B7280', background: '#F3F4F6', borderRadius: '8px', display: 'inline-flex' }}>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                                    </Link>
                                                    {!isSuperAdmin && (
                                                        <>
                                                            <Link href={route('incidents.edit', record.id)} style={{ padding: '0.4rem', color: '#3B82F6', background: '#EFF6FF', borderRadius: '8px', display: 'inline-flex' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                                            </Link>
                                                            <button onClick={() => handleDelete(record.id)} style={{ padding: '0.4rem', color: '#EF4444', background: '#FEF2F2', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'inline-flex' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {filteredRecords.length === 0 && (
                                    <tr>
                                        <td colSpan="7" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.5 }}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                                                <span>Tidak ada data laporan insiden.</span>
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
