import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import Select from 'react-select';

export default function Create({ auth, vehicles, workshops, defaultVehicleId }) {
    const { data, setData, post, processing, errors } = useForm({
        vehicle_id: defaultVehicleId || '',
        workshop_id: '',
        tanggal: new Date().toISOString().split('T')[0],
        jenis_servis: 'rutin',
        km: '',
        biaya: '',
        catatan: '',
        garansi_sampai: '',
        file_notas: [],
        items: [
            { nama_komponen: '', biaya: '', catatan: '' }
        ]
    });

    const addItem = () => {
        setData('items', [...data.items, { nama_komponen: '', biaya: '', catatan: '' }]);
    };

    const removeItem = (index) => {
        const newItems = [...data.items];
        newItems.splice(index, 1);
        setData('items', newItems);
    };

    const updateItem = (index, field, value) => {
        const newItems = [...data.items];
        newItems[index][field] = value;
        setData('items', newItems);
        
        // Auto calculate total cost if user updates item costs
        if (field === 'biaya') {
            const total = newItems.reduce((sum, item) => sum + (parseFloat(item.biaya) || 0), 0);
            setData('biaya', total.toString());
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('service-records.store'));
    };

    // Format options for react-select
    const vehicleOptions = vehicles.map(v => ({ value: v.id, label: `${v.plat_nomor} - ${v.merk} ${v.model}` }));
    const workshopOptions = [
        { value: '', label: '-- Bengkel Luar / Belum Terdaftar --' },
        ...workshops.map(w => ({ value: w.id, label: w.nama }))
    ];
    const jenisOptions = [
        { value: 'rutin', label: 'Servis Berkala / Rutin' },
        { value: 'insidental', label: 'Perbaikan Insidental / Darurat' },
        { value: 'suku_cadang', label: 'Penggantian Suku Cadang' },
        { value: 'lain_lain', label: 'Lain-lain (Tambal Ban, Isi Angin, Cuci, dll)' },
    ];

    const selectStyles = {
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
    };

    return (
        <AuthenticatedLayout>
            <Head title="Catat Servis — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Catat Riwayat Servis Baru</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Isi formulir ini untuk mendokumentasikan perawatan atau perbaikan kendaraan.</p>
                        </div>
                        <div className="header-action-links">
                            <Link href={route('service-records.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                        </div>
                    </div>

                    <div className="assignments-panel" style={{ padding: '2rem' }}>
                        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            
                            {/* Informasi Dasar Section */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Informasi Dasar</h3>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Kendaraan <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <Select 
                                            options={vehicleOptions}
                                            value={vehicleOptions.find(o => o.value === data.vehicle_id) || null}
                                            onChange={option => setData('vehicle_id', option ? option.value : '')}
                                            placeholder="Pilih Kendaraan..."
                                            isClearable
                                            styles={selectStyles}
                                        />
                                        <InputError message={errors.vehicle_id} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Bengkel Rekanan</label>
                                    <div style={{ flex: 1 }}>
                                        <Select 
                                            options={workshopOptions}
                                            value={workshopOptions.find(o => o.value === data.workshop_id) || workshopOptions[0]}
                                            onChange={option => setData('workshop_id', option ? option.value : '')}
                                            placeholder="-- Bengkel Luar / Belum Terdaftar --"
                                            isClearable
                                            styles={selectStyles}
                                        />
                                        <InputError message={errors.workshop_id} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Jenis Servis <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <Select 
                                            options={jenisOptions}
                                            value={jenisOptions.find(o => o.value === data.jenis_servis) || null}
                                            onChange={option => setData('jenis_servis', option ? option.value : '')}
                                            placeholder="Pilih jenis servis..."
                                            styles={selectStyles}
                                        />
                                        <InputError message={errors.jenis_servis} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </div>

                            {/* Waktu & Biaya Section */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Waktu & Biaya</h3>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Tanggal Servis <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="date" 
                                            value={data.tanggal} 
                                            onChange={e => setData('tanggal', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                        />
                                        <InputError message={errors.tanggal} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>KM Saat Servis <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="number" 
                                            value={data.km} 
                                            onChange={e => setData('km', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Mis: 45000"
                                        />
                                        <InputError message={errors.km} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Total Biaya (Rp) <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="number" 
                                            value={data.biaya} 
                                            onChange={e => setData('biaya', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Terisi otomatis jika mengisi rincian di bawah"
                                        />
                                        <InputError message={errors.biaya} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Upload Nota / Invoice</label>
                                    <div style={{ flex: 1 }}>
                                        <input
                                            type="file"
                                            multiple
                                            onChange={e => setData('file_notas', Array.from(e.target.files))}
                                            style={{ width: '100%', padding: '0.5rem', borderRadius: '12px', border: '1px dashed var(--border)', background: '#F9FAFB', outline: 'none', fontSize: '0.85rem' }}
                                        />
                                        <InputError message={errors.file_notas} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </div>

                            {/* Rincian Perbaikan Section */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Rincian Perbaikan / Sparepart</h3>
                                    <button type="button" onClick={addItem} style={{ background: '#EFF6FF', color: '#2563EB', padding: '0.5rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '700', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                        Tambah Item
                                    </button>
                                </div>

                                <div style={{ background: '#F8FAFC', borderRadius: '16px', border: '1px solid var(--border)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {data.items.map((item, idx) => (
                                        <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                            <div style={{ flex: 2 }}>
                                                <input
                                                    type="text"
                                                    value={item.nama_komponen}
                                                    onChange={e => updateItem(idx, 'nama_komponen', e.target.value)}
                                                    placeholder="Nama Komponen (Mis: Oli Mesin TMO 10W-40)"
                                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.85rem' }}
                                                />
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <input
                                                    type="number"
                                                    value={item.biaya}
                                                    onChange={e => updateItem(idx, 'biaya', e.target.value)}
                                                    placeholder="Biaya (Rp)"
                                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.85rem' }}
                                                />
                                            </div>
                                            <button type="button" onClick={() => removeItem(idx)} style={{ padding: '0.75rem', background: '#FEF2F2', color: '#EF4444', border: 'none', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Hapus Item">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                            </button>
                                        </div>
                                    ))}
                                    {data.items.length === 0 && (
                                        <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', padding: '1rem 0' }}>Tidak ada rincian ditambahkan. Anda bisa mengisi biaya total di atas saja.</div>
                                    )}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '1rem' }}>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Catatan Keluhan / Analisa</label>
                                    <div style={{ flex: 1 }}>
                                        <textarea 
                                            value={data.catatan} 
                                            onChange={e => setData('catatan', e.target.value)} 
                                            rows="3"
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', resize: 'vertical' }} 
                                            placeholder="Keluhan pengemudi atau catatan dari mekanik bengkel..."
                                        />
                                        <InputError message={errors.catatan} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginTop: '0.5rem', display: 'flex', justifySelf: 'flex-end', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button type="submit" disabled={processing} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.75rem 2rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: processing ? 'not-allowed' : 'pointer', opacity: processing ? 0.7 : 1 }}>
                                    {processing ? 'Menyimpan...' : 'Simpan Riwayat Servis'}
                                </button>
                            </div>
                        </form>
                    </div>
            </div>
        </AuthenticatedLayout>
    );
}
