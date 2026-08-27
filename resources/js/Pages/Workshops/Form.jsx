import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import Select from 'react-select';

const kategoriOptions = [
    { value: 'resmi', label: 'Bengkel Resmi (ATPM)' },
    { value: 'umum', label: 'Bengkel Umum' },
    { value: 'spesialis', label: 'Bengkel Spesialis (AC, Kaki-kaki, dll)' },
];

export default function Form({ workshop = null }) {
    const isEdit = !!workshop;

    const { data, setData, post, put, processing, errors } = useForm({
        nama: workshop?.nama || '',
        alamat: workshop?.alamat || '',
        telepon: workshop?.telepon || '',
        kategori: workshop?.kategori || '',
        catatan: workshop?.catatan || '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            put(route('workshops.update', workshop.id));
        } else {
            post(route('workshops.store'));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={isEdit ? 'Edit Bengkel — FleetMonitor' : 'Tambah Bengkel — FleetMonitor'} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>{isEdit ? 'Edit Data Bengkel' : 'Tambah Bengkel Rekanan'}</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Lengkapi informasi bengkel untuk memudahkan pencatatan riwayat servis.</p>
                        </div>
                        <div className="header-action-links">
                            <Link href={route('workshops.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                        </div>
                    </div>

                    <div className="assignments-panel" style={{ padding: '2rem' }}>
                        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            
                            {/* Specifications Section */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '1rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Informasi Utama</h3>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Nama Bengkel <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.nama} 
                                            onChange={e => setData('nama', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Contoh: Auto2000 Sudirman"
                                        />
                                        <InputError message={errors.nama} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Kategori <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <Select 
                                            options={kategoriOptions}
                                            value={kategoriOptions.find(o => o.value === data.kategori) || null}
                                            onChange={option => setData('kategori', option ? option.value : '')}
                                            placeholder="Pilih kategori bengkel..."
                                            isClearable
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    padding: '0.2rem 0.5rem',
                                                    borderRadius: '12px',
                                                    borderColor: state.isFocused ? 'var(--button-bg)' : 'var(--border)',
                                                    boxShadow: state.isFocused ? '0 0 0 1px var(--button-bg)' : 'none',
                                                    '&:hover': {
                                                        borderColor: state.isFocused ? 'var(--button-bg)' : '#9CA3AF'
                                                    }
                                                }),
                                                option: (base, state) => ({
                                                    ...base,
                                                    backgroundColor: state.isSelected ? 'var(--button-bg)' : state.isFocused ? '#E8F8F5' : '#FFF',
                                                    color: state.isSelected ? '#FFF' : 'var(--text-primary)',
                                                    cursor: 'pointer',
                                                    padding: '0.6rem 1rem'
                                                }),
                                                menu: (base) => ({
                                                    ...base,
                                                    borderRadius: '12px',
                                                    overflow: 'hidden',
                                                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)'
                                                })
                                            }}
                                        />
                                        <InputError message={errors.kategori} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>No. Telepon / HP</label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.telepon} 
                                            onChange={e => setData('telepon', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Contoh: 08123456789"
                                        />
                                        <InputError message={errors.telepon} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Alamat Lengkap</label>
                                    <div style={{ flex: 1 }}>
                                        <textarea 
                                            value={data.alamat} 
                                            onChange={e => setData('alamat', e.target.value)} 
                                            rows="3"
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', resize: 'vertical' }} 
                                            placeholder="Masukkan alamat bengkel..."
                                        />
                                        <InputError message={errors.alamat} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Catatan Khusus</label>
                                    <div style={{ flex: 1 }}>
                                        <textarea 
                                            value={data.catatan} 
                                            onChange={e => setData('catatan', e.target.value)} 
                                            rows="3"
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', resize: 'vertical' }} 
                                            placeholder="Opsional: Misal spesialis AC, sering diskon 10%, dll"
                                        />
                                        <InputError message={errors.catatan} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                                <button type="submit" disabled={processing} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.75rem 2rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: processing ? 'not-allowed' : 'pointer', opacity: processing ? 0.7 : 1 }}>
                                    {processing ? 'Menyimpan...' : 'Simpan Bengkel'}
                                </button>
                            </div>
                        </form>
                    </div>
            </div>
        </AuthenticatedLayout>
    );
}
