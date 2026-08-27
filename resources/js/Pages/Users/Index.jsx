import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import Swal from 'sweetalert2';

export default function Index({ users, filters, flash }) {
    const { auth } = usePage().props;
    const isSuperAdmin = auth.user?.role?.nama_role === 'Super Admin';
    const [search, setSearch] = useState(filters.search || '');
    const [selectedIds, setSelectedIds] = useState([]);
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        const delayDebounceFn = setTimeout(() => {
            router.get(route('users.index'), { search }, { 
                preserveState: true, 
                replace: true, 
                preserveScroll: true,
                showProgress: false 
            });
        }, 250);

        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedIds(users.data.map(u => u.id));
        } else {
            setSelectedIds([]);
        }
    };

    const handleSelect = (id) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus Pengguna?',
            text: 'Data pengguna ini tidak dapat dipulihkan!',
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
                router.delete(route('users.destroy', id), {
                    onSuccess: () => {
                        if (flash?.success) {
                            Swal.fire({
                                toast: true,
                                position: 'top-end',
                                icon: 'success',
                                title: 'Pengguna telah dihapus.',
                                showConfirmButton: false,
                                timer: 3000,
                                timerProgressBar: true,
                                customClass: {
                                    popup: 'custom-toast-popup',
                                    title: 'custom-toast-title'
                                }
                            });
                        }
                    }
                });
            }
        });
    };

    const handleBulkDelete = () => {
        Swal.fire({
            title: 'Hapus Massal?',
            text: `Anda yakin ingin menghapus ${selectedIds.length} pengguna terpilih?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Ya, Hapus Semua',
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
                router.post(route('users.bulk_destroy'), { ids: selectedIds }, {
                    onSuccess: () => {
                        setSelectedIds([]);
                        Swal.fire({
                            toast: true,
                            position: 'top-end',
                            icon: 'success',
                            title: 'Data terpilih telah dihapus.',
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

    return (
        <AuthenticatedLayout>
            <Head title="Manajemen Pengguna — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    {/* Header Row */}
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Pengguna Sistem</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Kelola akses dan data profil semua pengguna FleetMonitor.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                            <span>/</span>
                            <span>Manajemen Akses</span>
                            <span>/</span>
                            <span style={{ color: 'var(--button-bg)' }}>Pengguna</span>
                        </div>
                    </div>

                    {/* Toolbar (Search & Add) */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ position: 'relative' }}>
                            <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: '#9CA3AF' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input 
                                type="text" 
                                placeholder="Cari nama atau email..." 
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '50px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.85rem', width: '300px' }}
                            />
                        </div>
                        <Link href={route('users.create')} style={{ background: 'var(--text-primary)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            Tambah Data
                        </Link>
                    </div>

                    {/* Table Panel */}
                    <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                        {selectedIds.length > 0 && (
                            <div style={{ padding: '1rem 1.5rem', background: '#FEF2F2', borderBottom: '1px solid #FEE2E2', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: '#991B1B', fontWeight: '700', fontSize: '0.85rem' }}>{selectedIds.length} pengguna dipilih</span>
                                <button onClick={handleBulkDelete} style={{ background: '#EF4444', color: '#FFF', border: 'none', padding: '0.4rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}>
                                    Hapus Pilihan
                                </button>
                            </div>
                        )}
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                    <th style={{ padding: '0.6rem 1.5rem', width: '50px' }}>
                                        <input 
                                            type="checkbox" 
                                            onChange={handleSelectAll}
                                            checked={users.data.length > 0 && selectedIds.length === users.data.length}
                                            className="custom-checkbox"
                                        />
                                    </th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', width: '60px' }}>No</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Pengguna</th>
                                    {isSuperAdmin && (
                                        <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Perusahaan</th>
                                    )}
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>WhatsApp</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Role</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Status</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.data.map((user, index) => (
                                    <tr key={user.id} className="zebra-table-row">
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <input 
                                                type="checkbox" 
                                                checked={selectedIds.includes(user.id)}
                                                onChange={() => handleSelect(user.id)}
                                                className="custom-checkbox"
                                            />
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '700' }}>
                                            {(users.current_page - 1) * users.per_page + index + 1}
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <div>
                                                <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{user.name}</div>
                                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{user.email}</div>
                                            </div>
                                        </td>
                                        {isSuperAdmin && (
                                            <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                                                {user.company?.nama_perusahaan || '-'}
                                            </td>
                                        )}
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                                            {user.whatsapp || '-'}
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <span style={{ 
                                                background: user.role?.nama_role === 'Admin' ? '#E0E7FF' : '#E8F8F5', 
                                                color: user.role?.nama_role === 'Admin' ? '#4F46E5' : 'var(--button-bg)', 
                                                padding: '0.3rem 0.8rem', 
                                                borderRadius: '50px', 
                                                fontSize: '0.75rem', 
                                                fontWeight: '800' 
                                            }}>
                                                {user.role?.nama_role || 'No Role'}
                                            </span>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <span style={{ background: user.status === 'Aktif' ? '#D1FAE5' : '#FEE2E2', color: user.status === 'Aktif' ? '#065F46' : '#991B1B', padding: '0.2rem 0.6rem', borderRadius: '50px', fontSize: '0.7rem', fontWeight: '800' }}>
                                                {user.status || 'Aktif'}
                                            </span>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                <Link href={route('users.show', user.id)} style={{ padding: '0.4rem', color: '#6B7280', background: '#F3F4F6', borderRadius: '8px', display: 'inline-flex' }}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                                </Link>
                                                <Link href={route('users.edit', user.id)} style={{ padding: '0.4rem', color: '#3B82F6', background: '#EFF6FF', borderRadius: '8px', display: 'inline-flex' }}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                                </Link>
                                                <button onClick={() => handleDelete(user.id)} style={{ padding: '0.4rem', color: '#EF4444', background: '#FEF2F2', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'inline-flex' }}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {users.data.length === 0 && (
                                    <tr>
                                        <td colSpan="7" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            Tidak ada pengguna ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        
                        {/* Pagination Component */}
                        {users.links.length > 3 && (
                            <div style={{ padding: '0.6rem 1.5rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                {users.links.map((link, i) => (
                                    <Link
                                        key={i}
                                        href={link.url || '#'}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        style={{
                                            padding: '0.4rem 0.8rem',
                                            borderRadius: '8px',
                                            fontSize: '0.8rem',
                                            fontWeight: '700',
                                            color: link.active ? '#FFF' : 'var(--text-secondary)',
                                            background: link.active ? 'var(--text-primary)' : (link.url ? '#F3F4F6' : 'transparent'),
                                            textDecoration: 'none',
                                            opacity: link.url ? 1 : 0.5,
                                            pointerEvents: link.url ? 'auto' : 'none'
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
        </AuthenticatedLayout>
    );
}
