import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import Swal from 'sweetalert2';

export default function Index({ companies, filters, flash }) {
    const [search, setSearch] = useState(filters.search || '');
    const [selectedIds, setSelectedIds] = useState([]);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('company.show'), { search }, { preserveState: true, replace: true });
    };

    const handleUpdateStatus = (company) => {
        const currentStatus = company.status || 'Aktif';
        const nextStatus = currentStatus === 'Aktif' ? 'Nonaktif' : 'Aktif';

        Swal.fire({
            title: 'Ubah Status Perusahaan?',
            html: `Status saat ini: <b>${currentStatus}</b><br><br>Apakah Anda yakin ingin mengubah status menjadi <b>${nextStatus}</b>?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: `Ubah ke ${nextStatus}`,
            cancelButtonText: 'Batal',
            customClass: {
                popup: 'custom-swal-popup',
                title: 'custom-swal-title',
                confirmButton: 'custom-swal-confirm',
                cancelButton: 'custom-swal-cancel',
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: 'Memproses...',
                    html: 'Mohon tunggu sebentar',
                    allowOutsideClick: false,
                    didOpen: () => {
                        Swal.showLoading();
                    }
                });

                router.post(route('company.status.update', company.id), { status: nextStatus }, {
                    onSuccess: () => {
                        Swal.fire({
                            toast: true,
                            position: 'top-end',
                            icon: 'success',
                            title: 'Status berhasil diperbarui.',
                            showConfirmButton: false,
                            timer: 3000,
                            timerProgressBar: true,
                        });
                    },
                    onError: () => {
                        Swal.fire({
                            icon: 'error',
                            title: 'Oops...',
                            text: 'Terjadi kesalahan saat memproses permintaan Anda.',
                        });
                    }
                });
            }
        });
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedIds(companies.data.map(c => c.id));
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
            title: 'Hapus Perusahaan?',
            text: 'Data perusahaan ini tidak dapat dipulihkan!',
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
                router.delete(route('companies.destroy', id), {
                    onSuccess: () => {
                        if (flash?.success) {
                            Swal.fire({
                                title: 'Berhasil!',
                                text: 'Perusahaan telah dihapus.',
                                icon: 'success',
                                timer: 1500,
                                showConfirmButton: false,
                                customClass: { popup: 'custom-swal-popup' }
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
            text: `Anda yakin ingin menghapus ${selectedIds.length} perusahaan terpilih?`,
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
                router.post(route('companies.bulk_destroy'), { ids: selectedIds }, {
                    onSuccess: () => {
                        setSelectedIds([]);
                        Swal.fire({
                            title: 'Berhasil!',
                            text: 'Data terpilih telah dihapus.',
                            icon: 'success',
                            timer: 1500,
                            showConfirmButton: false,
                            customClass: { popup: 'custom-swal-popup' }
                        });
                    }
                });
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Manajemen Perusahaan — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    {/* Header Row */}
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Data Perusahaan</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Kelola daftar perusahaan atau cabang di FleetMonitor.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                            <span>/</span>
                            <span>Manajemen Akses</span>
                            <span>/</span>
                            <span style={{ color: 'var(--button-bg)' }}>Perusahaan</span>
                        </div>
                    </div>

                    {/* Toolbar (Search & Add) */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <form onSubmit={handleSearch} style={{ position: 'relative' }}>
                            <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: '#9CA3AF' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input 
                                type="text" 
                                placeholder="Cari nama atau email..." 
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '50px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.85rem', width: '300px' }}
                            />
                        </form>
                    </div>

                    {/* Table Panel */}
                    <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                        {selectedIds.length > 0 && (
                            <div style={{ padding: '1rem 1.5rem', background: '#FEF2F2', borderBottom: '1px solid #FEE2E2', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: '#991B1B', fontWeight: '700', fontSize: '0.85rem' }}>{selectedIds.length} perusahaan dipilih</span>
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
                                            checked={companies.data.length > 0 && selectedIds.length === companies.data.length}
                                            className="custom-checkbox"
                                        />
                                    </th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', width: '60px' }}>No</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Perusahaan</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Email Admin</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Telepon</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'center' }}>Status</th>
                                    <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {companies.data.map((company, index) => (
                                    <tr key={company.id} className="zebra-table-row">
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <input 
                                                type="checkbox" 
                                                checked={selectedIds.includes(company.id)}
                                                onChange={() => handleSelect(company.id)}
                                                className="custom-checkbox"
                                            />
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '700' }}>
                                            {(companies.current_page - 1) * companies.per_page + index + 1}
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                {company.logo ? (
                                                    <img src={`/storage/${company.logo}`} alt={company.nama_perusahaan} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                                                ) : (
                                                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--button-bg)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1rem' }}>
                                                        {company.nama_perusahaan.charAt(0).toUpperCase()}
                                                    </div>
                                                )}
                                                <div>
                                                    <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{company.nama_perusahaan}</div>
                                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{company.email || '-'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                                            {company.admin_user?.email || '-'}
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                                            {company.telepon || '-'}
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', textAlign: 'center' }}>
                                            <button 
                                                onClick={() => handleUpdateStatus(company)}
                                                style={{ 
                                                    background: (!company.status || company.status === 'Aktif') ? '#D1FAE5' : '#FEE2E2', 
                                                    color: (!company.status || company.status === 'Aktif') ? '#065F46' : '#991B1B', 
                                                    border: 'none',
                                                    padding: '0.3rem 0.8rem', 
                                                    borderRadius: '50px', 
                                                    fontSize: '0.75rem', 
                                                    fontWeight: '800',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s',
                                                }}
                                                title="Klik untuk ubah status"
                                            >
                                                {company.status || 'Aktif'}
                                            </button>
                                        </td>
                                        <td style={{ padding: '0.6rem 1.5rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                <Link href={route('company.detail', company.id)} style={{ padding: '0.4rem', color: '#6B7280', background: '#F3F4F6', borderRadius: '8px', display: 'inline-flex' }} title="Lihat Detail">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {companies.data.length === 0 && (
                                    <tr>
                                        <td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            Tidak ada perusahaan ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        
                        {/* Pagination Component */}
                        {companies.links.length > 3 && (
                            <div style={{ padding: '0.6rem 1.5rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                {companies.links.map((link, i) => (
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
