import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';
import Swal from 'sweetalert2';

const JENIS_OPTIONS = ['STNK', 'KIR', 'Asuransi Kendaraan', 'BPKB', 'SIM Pengemudi', 'Kartu Uji', 'Lainnya'];

const StatusBadge = ({ status, sisaHari }) => {
    const cfg = {
        active:  { label: 'Aktif',           cls: 'doc-badge-active' },
        warning: { label: 'Segera Expired',   cls: 'doc-badge-warning' },
        expired: { label: 'Kedaluwarsa',      cls: 'doc-badge-expired' },
    };
    const { label, cls } = cfg[status] || cfg.active;
    return (
        <span className={`doc-status-badge ${cls}`}>
            {label}
            {status === 'warning' && sisaHari >= 0 && <span style={{ marginLeft: '4px', opacity: 0.8 }}>({sisaHari}h)</span>}
        </span>
    );
};

export default function DocumentsIndex({ documents, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [filterStatus, setFilterStatus] = useState(filters?.status || '');
    const [filterJenis, setFilterJenis] = useState(filters?.jenis || '');

    const applyFilter = (overrides = {}) => {
        router.get(route('documents.index'), {
            search,
            status: filterStatus,
            jenis: filterJenis,
            ...overrides,
        }, { preserveState: true, replace: true });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        applyFilter();
    };

    const handleDelete = (doc) => {
        Swal.fire({
            title: 'Hapus Dokumen?',
            text: `Dokumen "${doc.jenis}" kendaraan ${doc.vehicle?.plat_nomor} akan dihapus permanen.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Ya, Hapus',
            cancelButtonText: 'Batal',
            customClass: {
                popup: 'custom-swal-popup', title: 'custom-swal-title',
                htmlContainer: 'custom-swal-text', confirmButton: 'custom-swal-confirm',
                cancelButton: 'custom-swal-cancel', actions: 'custom-swal-actions',
            },
            buttonsStyling: false,
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('vehicles.documents.destroy', { vehicle: doc.vehicle_id, document: doc.id }), {
                    onSuccess: () => {
                        Swal.fire({
                            toast: true, position: 'top-end', icon: 'success',
                            title: 'Dokumen berhasil dihapus.', showConfirmButton: false,
                            timer: 3000, timerProgressBar: true,
                            customClass: { popup: 'custom-toast-popup', title: 'custom-toast-title' }
                        });
                    }
                });
            }
        });
    };

    const coverImage = (doc) => {
        const img = doc.images?.find(i => i.is_utama) || doc.images?.[0];
        return img ? `/storage/${img.path}` : null;
    };

    return (
        <AuthenticatedLayout>
            <Head title="Dokumen Legalitas" />

            <style>{`
                .doc-page-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem; }
                .doc-page-title { font-size: 1.4rem; font-weight: 900; color: var(--text-primary); letter-spacing: -0.5px; }
                .doc-page-sub { font-size: 0.82rem; color: var(--text-secondary); margin-top: 2px; }

                .doc-filters { display: flex; gap: 0.75rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
                .doc-search-form { display: flex; gap: 0.5rem; flex: 1; min-width: 220px; }
                .doc-search-input { flex: 1; padding: 0.5rem 1rem; border: 1.5px solid var(--border); border-radius: 10px; font-size: 0.85rem; font-weight: 600; outline: none; transition: border-color 0.2s; background: #fff; }
                .doc-search-input:focus { border-color: var(--button-bg); }
                .doc-filter-select { padding: 0.5rem 1rem; border: 1.5px solid var(--border); border-radius: 10px; font-size: 0.85rem; font-weight: 600; outline: none; background: #fff; cursor: pointer; color: var(--text-primary); transition: border-color 0.2s; }
                .doc-filter-select:focus { border-color: var(--button-bg); }
                .doc-btn-search { padding: 0.5rem 1.25rem; background: var(--button-bg); color: #fff; border: none; border-radius: 10px; font-weight: 800; font-size: 0.85rem; cursor: pointer; transition: opacity 0.2s; }
                .doc-btn-search:hover { opacity: 0.88; }

                .doc-table-card { background: #fff; border-radius: 16px; border: 1px solid var(--border); overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
                .doc-table { width: 100%; border-collapse: collapse; }
                .doc-table thead { background: #f8fafc; }
                .doc-table th { padding: 0.85rem 1rem; text-align: left; font-size: 0.72rem; font-weight: 800; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid var(--border); }
                .doc-table td { padding: 0.9rem 1rem; font-size: 0.85rem; color: var(--text-primary); border-bottom: 1px solid #f3f4f6; vertical-align: middle; }
                .doc-table tbody tr:last-child td { border-bottom: none; }
                .doc-table tbody tr:hover { background: #fafafa; }

                .doc-cover-thumb { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; border: 1px solid var(--border); background: #f3f4f6; display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0; }
                .doc-cover-thumb img { width: 100%; height: 100%; object-fit: cover; }
                .doc-cover-thumb svg { width: 20px; height: 20px; color: #ccc; }

                .doc-vehicle-cell { display: flex; align-items: center; gap: 0.6rem; }
                .doc-plat { font-size: 0.78rem; font-weight: 800; font-family: monospace; background: #f3f4f6; padding: 2px 8px; border-radius: 6px; color: var(--text-primary); }
                .doc-merk { font-size: 0.75rem; color: var(--text-secondary); font-weight: 600; }

                .doc-jenis-pill { display: inline-flex; align-items: center; gap: 0.3rem; padding: 3px 10px; border-radius: 50px; font-size: 0.75rem; font-weight: 800; background: #e8f8f5; color: #00896e; }

                .doc-status-badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 50px; font-size: 0.75rem; font-weight: 800; }
                .doc-badge-active  { background: #e8f8f5; color: #00896e; }
                .doc-badge-warning { background: #fef3c7; color: #92400e; }
                .doc-badge-expired { background: #fef2f2; color: #b91c1c; }

                .doc-expired-date { font-size: 0.82rem; font-weight: 700; }
                .doc-expired-date.expired { color: #b91c1c; }
                .doc-expired-date.warning { color: #92400e; }

                .doc-action-btn { padding: 0.35rem 0.85rem; border-radius: 8px; font-size: 0.78rem; font-weight: 800; border: none; cursor: pointer; transition: all 0.2s; text-decoration: none; display: inline-flex; align-items: center; gap: 0.3rem; }
                .doc-btn-edit   { background: #f0f9ff; color: #0369a1; }
                .doc-btn-edit:hover { background: #0369a1; color: #fff; }
                .doc-btn-delete { background: #fef2f2; color: #b91c1c; margin-left: 0.4rem; }
                .doc-btn-delete:hover { background: #b91c1c; color: #fff; }

                .doc-empty { text-align: center; padding: 3.5rem 1rem; color: var(--text-secondary); }
                .doc-empty-icon { font-size: 3rem; margin-bottom: 0.75rem; }
                .doc-empty p { font-weight: 700; font-size: 0.95rem; }

                .doc-pagination { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; border-top: 1px solid var(--border); }
                .doc-pagination-info { font-size: 0.8rem; color: var(--text-secondary); font-weight: 600; }
                .doc-pagination-links { display: flex; gap: 0.4rem; }
                .doc-page-btn { padding: 0.35rem 0.75rem; border-radius: 8px; font-size: 0.8rem; font-weight: 700; border: 1.5px solid var(--border); background: #fff; color: var(--text-primary); cursor: pointer; text-decoration: none; transition: all 0.2s; }
                .doc-page-btn:hover, .doc-page-btn.active { background: var(--button-bg); color: #fff; border-color: var(--button-bg); }
                .doc-page-btn[disabled], .doc-page-btn.disabled { opacity: 0.4; cursor: not-allowed; pointer-events: none; }

                .doc-summary-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.25rem; }
                .doc-summary-card { background: #fff; border-radius: 14px; border: 1px solid var(--border); padding: 1rem 1.25rem; display: flex; align-items: center; gap: 0.75rem; }
                .doc-summary-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
                .doc-summary-val { font-size: 1.5rem; font-weight: 900; letter-spacing: -0.5px; }
                .doc-summary-label { font-size: 0.78rem; color: var(--text-secondary); font-weight: 700; }
            `}</style>

            <div className="doc-page-header">
                <div>
                    <div className="doc-page-title">
                        <span style={{ marginRight: '0.5rem' }}>🛡️</span>
                        Dokumen Legalitas
                    </div>
                    <div className="doc-page-sub">Kelola semua dokumen STNK, KIR, Asuransi & legalitas kendaraan armada.</div>
                </div>
            </div>

            {/* Summary Strip */}
            {(() => {
                const all = documents.data;
                const expired = all.filter(d => d.status === 'expired').length;
                const warning = all.filter(d => d.status === 'warning').length;
                const active  = all.filter(d => d.status === 'active').length;
                return (
                    <div className="doc-summary-strip">
                        <div className="doc-summary-card">
                            <div className="doc-summary-icon" style={{ background: '#e8f8f5' }}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00B894" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                            </div>
                            <div>
                                <div className="doc-summary-val" style={{ color: '#00B894' }}>{active}</div>
                                <div className="doc-summary-label">Aktif</div>
                            </div>
                        </div>
                        <div className="doc-summary-card">
                            <div className="doc-summary-icon" style={{ background: '#fef3c7' }}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                            </div>
                            <div>
                                <div className="doc-summary-val" style={{ color: '#d97706' }}>{warning}</div>
                                <div className="doc-summary-label">Segera Expired (≤30 hari)</div>
                            </div>
                        </div>
                        <div className="doc-summary-card">
                            <div className="doc-summary-icon" style={{ background: '#fef2f2' }}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                            </div>
                            <div>
                                <div className="doc-summary-val" style={{ color: '#ef4444' }}>{expired}</div>
                                <div className="doc-summary-label">Kedaluwarsa</div>
                            </div>
                        </div>
                    </div>
                );
            })()}

            {/* Filters */}
            <div className="doc-filters">
                <form className="doc-search-form" onSubmit={handleSearch}>
                    <input
                        className="doc-search-input"
                        placeholder="Cari nomor dokumen, plat, merek..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    <button type="submit" className="doc-btn-search">Cari</button>
                </form>
                <select
                    className="doc-filter-select"
                    value={filterStatus}
                    onChange={e => { setFilterStatus(e.target.value); applyFilter({ status: e.target.value }); }}
                >
                    <option value="">Semua Status</option>
                    <option value="active">Aktif</option>
                    <option value="warning">Segera Expired</option>
                    <option value="expired">Kedaluwarsa</option>
                </select>
                <select
                    className="doc-filter-select"
                    value={filterJenis}
                    onChange={e => { setFilterJenis(e.target.value); applyFilter({ jenis: e.target.value }); }}
                >
                    <option value="">Semua Jenis</option>
                    {JENIS_OPTIONS.map(j => <option key={j} value={j}>{j}</option>)}
                </select>
            </div>

            {/* Table */}
            <div className="doc-table-card">
                <table className="doc-table">
                    <thead>
                        <tr>
                            <th>Foto</th>
                            <th>Kendaraan</th>
                            <th>Jenis Dokumen</th>
                            <th>Nomor Dokumen</th>
                            <th>Tanggal Expired</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {documents.data.length === 0 ? (
                            <tr>
                                <td colSpan={7}>
                                    <div className="doc-empty">
                                        <div className="doc-empty-icon">🛡️</div>
                                        <p>Belum ada dokumen ditemukan.</p>
                                        <p style={{ fontSize: '0.82rem', marginTop: '0.4rem' }}>Tambahkan dokumen melalui halaman detail kendaraan.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : documents.data.map(doc => {
                            const cover = coverImage(doc);
                            const expiredDate = new Date(doc.tanggal_expired).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
                            return (
                                <tr key={doc.id}>
                                    <td>
                                        <div className="doc-cover-thumb">
                                            {cover
                                                ? <img src={cover} alt="cover" />
                                                : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                                            }
                                        </div>
                                    </td>
                                    <td>
                                        <div className="doc-vehicle-cell">
                                            <div>
                                                <div className="doc-plat">{doc.vehicle?.plat_nomor}</div>
                                                <div className="doc-merk">{doc.vehicle?.merk} {doc.vehicle?.model}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><span className="doc-jenis-pill">{doc.jenis}</span></td>
                                    <td style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.82rem' }}>{doc.nomor || <span style={{ color: '#ccc' }}>—</span>}</td>
                                    <td>
                                        <span className={`doc-expired-date ${doc.status}`}>{expiredDate}</span>
                                    </td>
                                    <td><StatusBadge status={doc.status} sisaHari={doc.sisa_hari} /></td>
                                    <td>
                                        <Link
                                            href={route('vehicles.show', doc.vehicle_id) + '#documents'}
                                            className="doc-action-btn doc-btn-edit"
                                        >
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                            Lihat
                                        </Link>
                                        <button
                                            className="doc-action-btn doc-btn-delete"
                                            onClick={() => handleDelete(doc)}
                                        >
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {/* Pagination */}
                {documents.last_page > 1 && (
                    <div className="doc-pagination">
                        <div className="doc-pagination-info">
                            Menampilkan {documents.from}–{documents.to} dari {documents.total} dokumen
                        </div>
                        <div className="doc-pagination-links">
                            {documents.links.map((link, i) => (
                                <a
                                    key={i}
                                    href={link.url || '#'}
                                    className={`doc-page-btn ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}
                                    onClick={(e) => { e.preventDefault(); if (link.url) router.get(link.url); }}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
