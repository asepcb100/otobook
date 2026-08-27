import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import Select from 'react-select';

export default function Form({ vehicles, workshops, serviceRecord = null, defaultVehicleId }) {
    const isEdit = !!serviceRecord;

    const { data, setData, post, put, processing, errors } = useForm({
        vehicle_id: serviceRecord?.vehicle_id || defaultVehicleId || '',
        workshop_id: serviceRecord?.workshop_id || '',
        tanggal: serviceRecord?.tanggal ? new Date(serviceRecord.tanggal).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        jenis_servis: serviceRecord?.jenis_servis || 'rutin',
        km: serviceRecord?.km || '',
        biaya: serviceRecord?.biaya || '',
        catatan: serviceRecord?.catatan || '',
        existing_file_notas: serviceRecord?.file_notas || [],
        existing_dokumentasi: serviceRecord?.dokumentasi || [],
        file_notas: [],
        dokumentasi: [],
        primary_nota: 0,
        primary_dokumentasi: 0,
        items: serviceRecord?.items && serviceRecord.items.length > 0 ? serviceRecord.items : [
            { nama_komponen: '', biaya: '', catatan: '' }
        ],
        _method: isEdit ? 'put' : 'post',
    });

    // Helper for file handling
    const handleFileSelect = (e, field) => {
        if (e.target.files.length > 0) {
            setData(field, [...data[field], ...Array.from(e.target.files)]);
        }
        // reset input
        e.target.value = null;
    };

    const removeNewFile = (index, field) => {
        const newFiles = [...data[field]];
        newFiles.splice(index, 1);
        setData(field, newFiles);
    };

    const removeExistingFile = (index, field) => {
        const newFiles = [...data[field]];
        newFiles.splice(index, 1);
        setData(field, newFiles);
    };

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
        // Inertia doesn't support multipart/form-data with PUT natively.
        // We use POST and append _method='put' which is handled by Laravel
        post(isEdit ? route('service-records.update', serviceRecord.id) : route('service-records.store'));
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
            <Head title={isEdit ? "Edit Riwayat Servis — FleetMonitor" : "Catat Servis — FleetMonitor"} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>{isEdit ? 'Edit Riwayat Servis' : 'Catat Riwayat Servis Baru'}</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>{isEdit ? 'Ubah informasi perawatan atau perbaikan kendaraan yang sudah tercatat.' : 'Isi formulir ini untuk mendokumentasikan perawatan atau perbaikan kendaraan.'}</p>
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

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                                {/* Komponen Galeri Media untuk Nota */}
                                <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', alignItems: 'flex-start' }}>
                                    <div style={{ width: '200px', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6B7280' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                        <span style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.05em', color: '#6B7280' }}>NOTA / INVOICE</span>
                                    </div>
                                    <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                                        {/* Existing Files */}
                                        {data.existing_file_notas.map((path, idx) => {
                                            const isPrimary = data.primary_nota === idx;
                                            return (
                                                <div key={`exist-nota-${idx}`} className="gallery-item group" style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', border: isPrimary ? '2px solid #10B981' : '1px solid var(--border)' }}>
                                                    {isPrimary && (
                                                        <div style={{ position: 'absolute', top: '0', left: '0', background: '#10B981', color: '#FFF', fontSize: '0.65rem', fontWeight: '800', padding: '0.2rem 0.5rem', borderBottomRightRadius: '8px', zIndex: 10 }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline', marginRight: '2px', marginBottom: '1px' }}><polyline points="20 6 9 17 4 12"></polyline></svg> UTAMA
                                                        </div>
                                                    )}
                                                    <img src={`/storage/${path}`} alt="Nota" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    
                                                    {/* Hover Actions */}
                                                    <div className="gallery-actions" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: 0, transition: 'opacity 0.2s' }}>
                                                        {!isPrimary && (
                                                            <button type="button" onClick={() => setData('primary_nota', idx)} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#FFF', color: '#10B981', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                                            </button>
                                                        )}
                                                        <button type="button" onClick={() => removeExistingFile(idx, 'existing_file_notas')} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#EF4444', color: '#FFF', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        {/* New Files */}
                                        {data.file_notas.map((file, idx) => {
                                            const actualIdx = data.existing_file_notas.length + idx;
                                            const isPrimary = data.primary_nota === actualIdx;
                                            return (
                                                <div key={`new-nota-${idx}`} className="gallery-item group" style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', border: isPrimary ? '2px solid #10B981' : '1px solid var(--border)' }}>
                                                    {isPrimary && (
                                                        <div style={{ position: 'absolute', top: '0', left: '0', background: '#10B981', color: '#FFF', fontSize: '0.65rem', fontWeight: '800', padding: '0.2rem 0.5rem', borderBottomRightRadius: '8px', zIndex: 10 }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline', marginRight: '2px', marginBottom: '1px' }}><polyline points="20 6 9 17 4 12"></polyline></svg> UTAMA
                                                        </div>
                                                    )}
                                                    <img src={URL.createObjectURL(file)} alt="Nota Baru" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    
                                                    {/* Hover Actions */}
                                                    <div className="gallery-actions" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: 0, transition: 'opacity 0.2s' }}>
                                                        {!isPrimary && (
                                                            <button type="button" onClick={() => setData('primary_nota', actualIdx)} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#FFF', color: '#10B981', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                                            </button>
                                                        )}
                                                        <button type="button" onClick={() => removeNewFile(idx, 'file_notas')} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#EF4444', color: '#FFF', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        
                                        {/* Upload Button */}
                                        <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '120px', height: '120px', cursor: 'pointer', background: '#F8FAFC', border: '1px dashed #CBD5E1', borderRadius: '12px', transition: 'border-color 0.2s, background-color 0.2s' }} className="hover:border-blue-400 hover:bg-blue-50">
                                            {data.existing_file_notas.length === 0 && data.file_notas.length === 0 ? (
                                                <>
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" style={{ marginBottom: '0.5rem' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                                    <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#64748B' }}>Unggah Foto</span>
                                                </>
                                            ) : (
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                            )}
                                            <input type="file" multiple accept="image/*" onChange={e => handleFileSelect(e, 'file_notas')} style={{ display: 'none' }} />
                                        </label>
                                    </div>
                                    <InputError message={errors.file_notas} style={{ width: '100%', marginTop: '0.5rem' }} />
                                </div>

                                {/* Komponen Galeri Media untuk Dokumentasi */}
                                <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', alignItems: 'flex-start' }}>
                                    <div style={{ width: '200px', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6B7280' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                        <span style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.05em', color: '#6B7280' }}>FOTO DOKUMENTASI</span>
                                    </div>
                                    <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                                        {/* Existing Files */}
                                        {data.existing_dokumentasi.map((path, idx) => {
                                            const isPrimary = data.primary_dokumentasi === idx;
                                            return (
                                                <div key={`exist-dok-${idx}`} className="gallery-item group" style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', border: isPrimary ? '2px solid #10B981' : '1px solid var(--border)' }}>
                                                    {isPrimary && (
                                                        <div style={{ position: 'absolute', top: '0', left: '0', background: '#10B981', color: '#FFF', fontSize: '0.65rem', fontWeight: '800', padding: '0.2rem 0.5rem', borderBottomRightRadius: '8px', zIndex: 10 }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline', marginRight: '2px', marginBottom: '1px' }}><polyline points="20 6 9 17 4 12"></polyline></svg> UTAMA
                                                        </div>
                                                    )}
                                                    <img src={`/storage/${path}`} alt="Dokumentasi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    
                                                    {/* Hover Actions */}
                                                    <div className="gallery-actions" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: 0, transition: 'opacity 0.2s' }}>
                                                        {!isPrimary && (
                                                            <button type="button" onClick={() => setData('primary_dokumentasi', idx)} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#FFF', color: '#10B981', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                                            </button>
                                                        )}
                                                        <button type="button" onClick={() => removeExistingFile(idx, 'existing_dokumentasi')} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#EF4444', color: '#FFF', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        {/* New Files */}
                                        {data.dokumentasi.map((file, idx) => {
                                            const actualIdx = data.existing_dokumentasi.length + idx;
                                            const isPrimary = data.primary_dokumentasi === actualIdx;
                                            return (
                                                <div key={`new-dok-${idx}`} className="gallery-item group" style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', border: isPrimary ? '2px solid #10B981' : '1px solid var(--border)' }}>
                                                    {isPrimary && (
                                                        <div style={{ position: 'absolute', top: '0', left: '0', background: '#10B981', color: '#FFF', fontSize: '0.65rem', fontWeight: '800', padding: '0.2rem 0.5rem', borderBottomRightRadius: '8px', zIndex: 10 }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline', marginRight: '2px', marginBottom: '1px' }}><polyline points="20 6 9 17 4 12"></polyline></svg> UTAMA
                                                        </div>
                                                    )}
                                                    <img src={URL.createObjectURL(file)} alt="Dokumentasi Baru" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    
                                                    {/* Hover Actions */}
                                                    <div className="gallery-actions" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: 0, transition: 'opacity 0.2s' }}>
                                                        {!isPrimary && (
                                                            <button type="button" onClick={() => setData('primary_dokumentasi', actualIdx)} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#FFF', color: '#10B981', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                                            </button>
                                                        )}
                                                        <button type="button" onClick={() => removeNewFile(idx, 'dokumentasi')} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#EF4444', color: '#FFF', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        
                                        {/* Upload Button */}
                                        <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '120px', height: '120px', cursor: 'pointer', background: '#F8FAFC', border: '1px dashed #CBD5E1', borderRadius: '12px', transition: 'border-color 0.2s, background-color 0.2s' }} className="hover:border-blue-400 hover:bg-blue-50">
                                            {data.existing_dokumentasi.length === 0 && data.dokumentasi.length === 0 ? (
                                                <>
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" style={{ marginBottom: '0.5rem' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                                    <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#64748B' }}>Unggah Foto</span>
                                                </>
                                            ) : (
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                            )}
                                            <input type="file" multiple accept="image/*" onChange={e => handleFileSelect(e, 'dokumentasi')} style={{ display: 'none' }} />
                                        </label>
                                    </div>
                                    <InputError message={errors.dokumentasi} style={{ width: '100%', marginTop: '0.5rem' }} />
                                </div>
                            </div>

                            <style>{`
                                .gallery-item:hover .gallery-actions {
                                    opacity: 1 !important;
                                }
                            `}</style>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginTop: '0.5rem', display: 'flex', justifySelf: 'flex-end', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button type="submit" disabled={processing} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.75rem 2rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: processing ? 'not-allowed' : 'pointer', opacity: processing ? 0.7 : 1 }}>
                                    {processing ? 'Menyimpan...' : (isEdit ? 'Update Riwayat Servis' : 'Simpan Riwayat Servis')}
                                </button>
                            </div>
                        </form>
                    </div>
            </div>
        </AuthenticatedLayout>
    );
}
