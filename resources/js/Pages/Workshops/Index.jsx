import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import Swal from 'sweetalert2';

export default function Index({ workshops }) {
    const { auth, flash } = usePage().props;
    const isSuperAdmin = auth.user?.role?.nama_role === 'Super Admin';
    const [search, setSearch] = useState(''); // Visual only if not supported by backend yet

    useEffect(() => {
        if (flash?.message) {
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: flash.message,
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                background: '#10B981',
                color: '#FFF',
                iconColor: '#FFF',
                customClass: {
                    popup: 'custom-toast-popup'
                }
            });
        }
    }, [flash]);

    const handleDelete = (workshop) => {
        if (workshop.service_records_count > 0) {
            Swal.fire({
                title: 'Tidak Bisa Dihapus!',
                text: `Bengkel ini tidak bisa dihapus karena memiliki ${workshop.service_records_count} riwayat servis yang terhubung.`,
                icon: 'error',
                confirmButtonText: 'Tutup',
                customClass: {
                    popup: 'custom-swal-popup',
                    title: 'custom-swal-title',
                    htmlContainer: 'custom-swal-text',
                    confirmButton: 'custom-swal-confirm',
                    icon: 'custom-swal-icon',
                    actions: 'custom-swal-actions'
                },
                buttonsStyling: false
            });
            return;
        }

        Swal.fire({
            title: 'Hapus Bengkel?',
            text: 'Data bengkel akan dihapus permanen. Lanjutkan?',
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
                router.delete(route('workshops.destroy', workshop.id));
            }
        });
    };

    // Filter local since we don't have backend search for this yet
    const filteredWorkshops = workshops.filter(w => 
        w.nama.toLowerCase().includes(search.toLowerCase()) || 
        w.kategori.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AuthenticatedLayout>
            <Head title="Master Bengkel — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    {/* Header Row */}
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Master Bengkel</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Kelola daftar bengkel rekanan untuk servis kendaraan armada Anda.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                            <span>/</span>
                            <span style={{ color: 'var(--button-bg)' }}>Master Bengkel</span>
                        </div>
                    </div>

                    {/* Toolbar (Search & Add) */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ position: 'relative' }}>
                            <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: '#9CA3AF' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input 
                                type="text" 
                                placeholder="Cari nama bengkel atau kategori..." 
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '50px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.85rem', width: '300px' }}
                            />
                        </div>
                        {!isSuperAdmin && (
                            <Link href={route('workshops.create')} style={{ background: 'var(--text-primary)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                Tambah Bengkel
                            </Link>
                        )}
                    </div>

                    {/* Table Panel */}
                    <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', width: '60px' }}>No</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Nama Bengkel</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Kategori</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Telepon</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Servis</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredWorkshops.map((workshop, index) => (
                                    <tr key={workshop.id} className="zebra-table-row">
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '700' }}>
                                            {index + 1}
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--brand)' }}>
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{workshop.nama}</div>
                                                    {workshop.catatan && <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{workshop.catatan}</div>}
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <span style={{ 
                                                background: workshop.kategori === 'resmi' ? '#EFF6FF' : (workshop.kategori === 'spesialis' ? '#F5F3FF' : '#F3F4F6'), 
                                                color: workshop.kategori === 'resmi' ? '#2563EB' : (workshop.kategori === 'spesialis' ? '#7C3AED' : '#4B5563'), 
                                                padding: '0.3rem 0.8rem', 
                                                borderRadius: '50px', 
                                                fontSize: '0.75rem', 
                                                fontWeight: '800' 
                                            }}>
                                                {workshop.kategori.charAt(0).toUpperCase() + workshop.kategori.slice(1)}
                                            </span>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                                                {workshop.telepon || '-'}
                                            </div>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.3rem 0.6rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                                                {workshop.service_records_count || 0} Riwayat
                                            </div>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                <Link href={route('workshops.show', workshop.id)} style={{ padding: '0.4rem', color: '#6B7280', background: '#F3F4F6', borderRadius: '8px', display: 'inline-flex' }}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                                </Link>
                                                {!isSuperAdmin && (
                                                    <>
                                                        <Link href={route('workshops.edit', workshop.id)} style={{ padding: '0.4rem', color: '#3B82F6', background: '#EFF6FF', borderRadius: '8px', display: 'inline-flex' }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                                        </Link>
                                                        <button onClick={() => handleDelete(workshop)} style={{ padding: '0.4rem', color: '#EF4444', background: '#FEF2F2', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'inline-flex' }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredWorkshops.length === 0 && (
                                    <tr>
                                        <td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.5 }}><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                                                <span>Tidak ada data bengkel ditemukan.</span>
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
