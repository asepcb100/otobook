import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import Swal from 'sweetalert2';

export default function Index({ auth, fuelLogs }) {
    const isSuperAdmin = auth.user?.role?.nama_role === 'Super Admin';

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus Riwayat BBM?',
            text: 'Data riwayat pengisian ini akan dihapus permanen!',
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
                router.delete(route('fuel-logs.destroy', id));
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Riwayat BBM — OtoMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                {/* Header Row */}
                <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Riwayat BBM</h2>
                        <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Daftar riwayat pengisian bahan bakar armada.</p>
                    </div>
                    <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                        <span>/</span>
                        <span style={{ color: 'var(--button-bg)' }}>Riwayat BBM</span>
                    </div>
                </div>

                {/* Toolbar */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    {!isSuperAdmin && (
                        <Link href={route('fuel-logs.create')} style={{ background: 'var(--text-primary)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            Catat Pengisian
                        </Link>
                    )}
                </div>

                {/* Table Panel */}
                <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Tanggal</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Kendaraan</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Jenis BBM</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Liter</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Total Biaya</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Input By</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fuelLogs.map((log) => (
                                <tr key={log.id} className="zebra-table-row">
                                    <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '700' }}>
                                        {new Date(log.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{log.vehicle?.plat_nomor}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{log.vehicle?.merk} {log.vehicle?.model}</div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ 
                                            display: 'inline-block', 
                                            background: '#EFF6FF', 
                                            color: '#1E40AF', 
                                            padding: '0.3rem 0.6rem', 
                                            borderRadius: '6px', 
                                            fontSize: '0.75rem', 
                                            fontWeight: '800',
                                        }}>
                                            {log.fuel_type?.nama}
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                                            {log.liter} L
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontWeight: '700', color: 'var(--text-secondary)', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                                            Rp {new Intl.NumberFormat('id-ID').format(log.total_biaya)}
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                        {log.user?.name}
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <Link href={route('fuel-logs.show', log.id)} style={{ padding: '0.4rem', color: '#6B7280', background: '#F3F4F6', borderRadius: '8px', display: 'inline-flex' }}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                            </Link>
                                            {!isSuperAdmin && (
                                                <>
                                                    <Link href={route('fuel-logs.edit', log.id)} style={{ padding: '0.4rem', color: '#3B82F6', background: '#EFF6FF', borderRadius: '8px', display: 'inline-flex' }}>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                                    </Link>
                                                    <button onClick={() => handleDelete(log.id)} style={{ padding: '0.4rem', color: '#EF4444', background: '#FEF2F2', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'inline-flex' }}>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {fuelLogs.length === 0 && (
                                <tr>
                                    <td colSpan="7" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                        Belum ada riwayat pengisian BBM.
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
