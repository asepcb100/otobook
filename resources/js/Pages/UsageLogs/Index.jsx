import React, { useState, useEffect, useRef } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function Index({ logs, filters }) {
    const { auth } = usePage().props;
    const { delete: destroy } = useForm();
    const isStaffDriver = auth.user?.role?.nama_role === 'Staff/Driver';

    const [search, setSearch] = useState(filters?.search || '');
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        const delayDebounceFn = setTimeout(() => {
            router.get(route('usage-logs.index'), { search }, { 
                preserveState: true, 
                replace: true, 
                preserveScroll: true,
                showProgress: false 
            });
        }, 250);

        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus Log Pemakaian?',
            text: 'Data log pemakaian ini tidak dapat dikembalikan!',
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
                destroy(route('usage-logs.destroy', id), {
                    onSuccess: () => {
                        // Toast handled by AuthenticatedLayout flash
                    }
                });
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Log Pemakaian — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                {/* Header Row */}
                <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Log Pemakaian</h2>
                        <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Catat aktivitas pemakaian armada operasional perusahaan.</p>
                    </div>
                    <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                        <span>/</span>
                        <span style={{ color: 'var(--button-bg)' }}>Log Pemakaian</span>
                    </div>
                </div>

                {/* Toolbar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ position: 'relative' }}>
                        <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: '#9CA3AF' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        <input 
                            type="text" 
                            placeholder="Cari plat, pengemudi, tujuan..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '50px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.85rem', width: '300px' }}
                        />
                    </div>
                    <Link href={route('usage-logs.create')} style={{ background: 'var(--text-primary)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        Catat Pemakaian
                    </Link>
                </div>

                {/* Table Panel */}
                <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Tanggal & Kendaraan</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Pengemudi</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Tujuan</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>KM</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Status</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.data.length > 0 ? logs.data.map(log => (
                                <tr key={log.id} className="zebra-table-row">
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#64748B' }}>
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{log.vehicle.plat_nomor}</div>
                                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{new Date(log.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '0.85rem' }}>{log.user.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{log.keperluan}</div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {log.tujuan}
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '0.85rem' }}>{new Intl.NumberFormat('id-ID').format(log.km_awal)}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Akhir: {log.km_akhir ? new Intl.NumberFormat('id-ID').format(log.km_akhir) : '-'}</div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <span style={{ 
                                            background: log.status === 'Selesai' ? '#E8F8F5' : '#FEF3C7', 
                                            color: log.status === 'Selesai' ? 'var(--button-bg)' : '#D97706', 
                                            padding: '0.3rem 0.8rem', 
                                            borderRadius: '50px', 
                                            fontSize: '0.75rem', 
                                            fontWeight: '800' 
                                        }}>
                                            {log.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <Link href={route('usage-logs.show', log.id)} style={{ padding: '0.4rem', color: '#6B7280', background: '#F3F4F6', borderRadius: '8px', display: 'inline-flex' }}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                            </Link>
                                            <button onClick={() => handleDelete(log.id)} style={{ padding: '0.4rem', color: '#EF4444', background: '#FEF2F2', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'inline-flex' }}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Belum ada data log pemakaian ditemukan.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    
                    {/* Pagination Component */}
                    {logs.links && logs.links.length > 3 && (
                        <div style={{ padding: '0.6rem 1.5rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            {logs.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    style={{
                                        padding: '0.4rem 0.8rem',
                                        borderRadius: '6px',
                                        fontSize: '0.85rem',
                                        fontWeight: '700',
                                        textDecoration: 'none',
                                        background: link.active ? 'var(--button-bg)' : (link.url ? '#FFF' : '#F9FAFB'),
                                        color: link.active ? '#FFF' : (link.url ? 'var(--text-primary)' : '#D1D5DB'),
                                        border: `1px solid ${link.active ? 'var(--button-bg)' : '#E5E7EB'}`,
                                        pointerEvents: link.url ? 'auto' : 'none'
                                    }}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
