import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import Swal from 'sweetalert2';

export default function Index({ auth, fuelTypes }) {
    const isSuperAdmin = auth.user?.role?.nama_role === 'Super Admin';
    const { flash } = usePage().props;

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

    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const { data, setData, post, put, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        nama: '',
        harga_per_liter: '',
        keterangan: '',
    });

    const formatNumber = (val) => {
        if (!val) return '';
        return val.toString().replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    };

    const openModal = (fuelType = null) => {
        clearErrors();
        if (fuelType) {
            setEditingId(fuelType.id);
            setData({
                nama: fuelType.nama,
                harga_per_liter: formatNumber(fuelType.harga_per_liter),
                keterangan: fuelType.keterangan || '',
            });
        } else {
            setEditingId(null);
            reset();
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setTimeout(() => reset(), 300);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            put(route('fuel-types.update', editingId), {
                onSuccess: () => closeModal(),
            });
        } else {
            post(route('fuel-types.store'), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus Master BBM?',
            text: 'Data jenis BBM ini akan dihapus permanen!',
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
                destroy(route('fuel-types.destroy', id));
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Master BBM — OtoMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                {/* Header Row */}
                <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Master BBM</h2>
                        <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Kelola daftar jenis BBM dan harga per liter.</p>
                    </div>
                    <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                        <span>/</span>
                        <span style={{ color: 'var(--button-bg)' }}>Master BBM</span>
                    </div>
                </div>

                {/* Toolbar */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    {!isSuperAdmin && (
                        <button onClick={() => openModal()} style={{ background: 'var(--text-primary)', color: '#FFF', border: 'none', cursor: 'pointer', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            Tambah BBM
                        </button>
                    )}
                </div>

                {/* Table Panel */}
                <div className="assignments-panel" style={{ padding: '0', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', background: '#F9FAFB' }}>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', width: '60px' }}>No</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Nama BBM</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Harga per Liter</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Keterangan</th>
                                <th style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fuelTypes.map((fuel, index) => (
                                <tr key={fuel.id} className="zebra-table-row">
                                    <td style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '700' }}>
                                        {index + 1}
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{fuel.nama}</div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontWeight: '700', color: 'var(--text-secondary)', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                                            Rp {new Intl.NumberFormat('id-ID').format(fuel.harga_per_liter)}
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem' }}>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                            {fuel.keterangan || '-'}
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.6rem 1.5rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            {!isSuperAdmin && (
                                                <>
                                                    <button onClick={() => openModal(fuel)} style={{ padding: '0.4rem', color: '#3B82F6', background: '#EFF6FF', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'inline-flex' }}>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                                    </button>
                                                    <button onClick={() => handleDelete(fuel.id)} style={{ padding: '0.4rem', color: '#EF4444', background: '#FEF2F2', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'inline-flex' }}>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {fuelTypes.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                        Belum ada data Master BBM.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Form */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }} onClick={closeModal}></div>
                    <div style={{ background: '#FFF', borderRadius: '16px', width: '100%', maxWidth: '500px', padding: '1.5rem', position: 'relative', zIndex: 1001, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                                {editingId ? 'Edit BBM' : 'Tambah BBM Baru'}
                            </h3>
                            <button onClick={closeModal} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Nama BBM <span style={{ color: '#EF4444' }}>*</span></label>
                                <input
                                    type="text"
                                    value={data.nama}
                                    onChange={e => setData('nama', e.target.value)}
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                    placeholder="Contoh: Pertalite, Pertamax"
                                    autoFocus
                                />
                                <InputError message={errors.nama} style={{ marginTop: '0.25rem' }} />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Harga per Liter (Rp) <span style={{ color: '#EF4444' }}>*</span></label>
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '700' }}>
                                        Rp
                                    </div>
                                    <input
                                        type="text"
                                        value={data.harga_per_liter}
                                        onChange={e => setData('harga_per_liter', formatNumber(e.target.value))}
                                        style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                        placeholder="10.000"
                                    />
                                </div>
                                <InputError message={errors.harga_per_liter} style={{ marginTop: '0.25rem' }} />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Keterangan</label>
                                <textarea
                                    value={data.keterangan}
                                    onChange={e => setData('keterangan', e.target.value)}
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', resize: 'vertical' }}
                                    rows="3"
                                    placeholder="Catatan opsional..."
                                ></textarea>
                                <InputError message={errors.keterangan} style={{ marginTop: '0.25rem' }} />
                            </div>

                            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border)' }}>
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    style={{ padding: '0.8rem 2rem', background: '#F3F4F6', color: '#4B5563', borderRadius: '50px', border: 'none', fontWeight: '800', cursor: 'pointer', fontSize: '0.9rem' }}
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    style={{ padding: '0.8rem 2rem', background: 'var(--button-bg)', color: '#FFF', borderRadius: '50px', border: 'none', fontWeight: '800', cursor: 'pointer', opacity: processing ? 0.7 : 1, fontSize: '0.9rem' }}
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan BBM'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
