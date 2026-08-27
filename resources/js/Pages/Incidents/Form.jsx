import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import Select from 'react-select';

export default function Form({ vehicles, incident = null, defaultVehicleId }) {
    const isEdit = !!incident;

    const { data, setData, post, processing, errors } = useForm({
        vehicle_id: incident?.vehicle_id || defaultVehicleId || '',
        tanggal_kejadian: incident?.tanggal_kejadian ? new Date(incident.tanggal_kejadian).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        lokasi: incident?.lokasi || '',
        jenis_insiden: incident?.jenis_insiden || 'kecelakaan',
        keparahan: incident?.keparahan || 'ringan',
        deskripsi: incident?.deskripsi || '',
        status_klaim: incident?.status_klaim || 'tidak_diklaim',
        biaya_kerugian: incident?.biaya_kerugian || '',
        existing_foto: incident?.foto || [],
        foto: [],
        primary_foto: 0,
        _method: isEdit ? 'put' : 'post',
    });

    // Helper for file handling
    const handleFileSelect = (e, field) => {
        if (e.target.files.length > 0) {
            setData(field, [...data[field], ...Array.from(e.target.files)]);
        }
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

    const submit = (e) => {
        e.preventDefault();
        post(isEdit ? route('incidents.update', incident.id) : route('incidents.store'));
    };

    // Format options for react-select
    const vehicleOptions = vehicles.map(v => ({ value: v.id, label: `${v.plat_nomor} - ${v.merk} ${v.model}` }));
    
    const jenisOptions = [
        { value: 'kecelakaan', label: 'Kecelakaan Lalu Lintas' },
        { value: 'kerusakan_ringan', label: 'Kerusakan Ringan (Terserempet/Penyok)' },
        { value: 'tilang', label: 'Pelanggaran Lalu Lintas (Tilang)' },
        { value: 'lain_lain', label: 'Lain-lain' },
    ];

    const keparahanOptions = [
        { value: 'ringan', label: 'Ringan (Masih bisa beroperasi aman)' },
        { value: 'sedang', label: 'Sedang (Butuh perbaikan segera)' },
        { value: 'berat', label: 'Berat (Tidak bisa beroperasi / Rusak Parah)' },
    ];

    const statusKlaimOptions = [
        { value: 'tidak_diklaim', label: 'Tidak Diklaim (Ditanggung Sendiri/Selesai)' },
        { value: 'diajukan', label: 'Diajukan ke Asuransi' },
        { value: 'diproses', label: 'Sedang Diproses Asuransi' },
        { value: 'selesai', label: 'Klaim Selesai / Disetujui' },
        { value: 'ditolak', label: 'Klaim Ditolak' },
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
            <Head title={isEdit ? "Edit Laporan Insiden — FleetMonitor" : "Lapor Insiden — FleetMonitor"} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>{isEdit ? 'Edit Laporan Insiden' : 'Buat Laporan Insiden Baru'}</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>{isEdit ? 'Ubah rincian laporan kecelakaan atau pelanggaran.' : 'Catat kronologi kejadian yang melibatkan armada secara rinci.'}</p>
                        </div>
                        <div className="header-action-links">
                            <Link href={route('incidents.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                        </div>
                    </div>

                    <div className="assignments-panel" style={{ padding: '2rem' }}>
                        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            
                            {/* Informasi Dasar Section */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Detail Kejadian</h3>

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
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Tanggal & Lokasi Kejadian <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1, display: 'flex', gap: '1rem' }}>
                                        <div style={{ flex: 1 }}>
                                            <input 
                                                type="date" 
                                                value={data.tanggal_kejadian} 
                                                onChange={e => setData('tanggal_kejadian', e.target.value)} 
                                                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            />
                                            <InputError message={errors.tanggal_kejadian} style={{ marginTop: '0.5rem' }} />
                                        </div>
                                        <div style={{ flex: 2 }}>
                                            <input 
                                                type="text" 
                                                value={data.lokasi} 
                                                onChange={e => setData('lokasi', e.target.value)} 
                                                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                                placeholder="Contoh: Jl. Sudirman, Km 45, dsb."
                                            />
                                            <InputError message={errors.lokasi} style={{ marginTop: '0.5rem' }} />
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Jenis & Keparahan <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1, display: 'flex', gap: '1rem' }}>
                                        <div style={{ flex: 1 }}>
                                            <Select 
                                                options={jenisOptions}
                                                value={jenisOptions.find(o => o.value === data.jenis_insiden) || null}
                                                onChange={option => setData('jenis_insiden', option ? option.value : '')}
                                                placeholder="Pilih jenis insiden..."
                                                styles={selectStyles}
                                            />
                                            <InputError message={errors.jenis_insiden} style={{ marginTop: '0.5rem' }} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <Select 
                                                options={keparahanOptions}
                                                value={keparahanOptions.find(o => o.value === data.keparahan) || null}
                                                onChange={option => setData('keparahan', option ? option.value : '')}
                                                placeholder="Tingkat keparahan..."
                                                styles={selectStyles}
                                            />
                                            <InputError message={errors.keparahan} style={{ marginTop: '0.5rem' }} />
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Kronologi Kejadian</label>
                                    <div style={{ flex: 1 }}>
                                        <textarea 
                                            value={data.deskripsi} 
                                            onChange={e => setData('deskripsi', e.target.value)} 
                                            rows="4"
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', resize: 'vertical' }} 
                                            placeholder="Jelaskan secara kronologis bagaimana kejadian tersebut berlangsung..."
                                        />
                                        <InputError message={errors.deskripsi} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </div>

                            {/* Status Klaim Section */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Asuransi & Estimasi Biaya</h3>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Status Klaim Asuransi <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <Select 
                                            options={statusKlaimOptions}
                                            value={statusKlaimOptions.find(o => o.value === data.status_klaim) || null}
                                            onChange={option => setData('status_klaim', option ? option.value : '')}
                                            placeholder="Status klaim saat ini..."
                                            styles={selectStyles}
                                        />
                                        <InputError message={errors.status_klaim} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Estimasi Kerugian (Rp)</label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="number" 
                                            value={data.biaya_kerugian} 
                                            onChange={e => setData('biaya_kerugian', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Estimasi biaya perbaikan atau kerugian"
                                        />
                                        <InputError message={errors.biaya_kerugian} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </div>

                            {/* Komponen Galeri Media untuk Dokumentasi Insiden */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '1rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', alignItems: 'flex-start' }}>
                                    <div style={{ width: '200px', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6B7280' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                        <span style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.05em', color: '#6B7280' }}>FOTO KEJADIAN</span>
                                    </div>
                                    <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                                        {/* Existing Files */}
                                        {data.existing_foto.map((path, idx) => {
                                            const isPrimary = data.primary_foto === idx;
                                            return (
                                                <div key={`exist-foto-${idx}`} className="gallery-item group" style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', border: isPrimary ? '2px solid #DC2626' : '1px solid var(--border)' }}>
                                                    {isPrimary && (
                                                        <div style={{ position: 'absolute', top: '0', left: '0', background: '#DC2626', color: '#FFF', fontSize: '0.65rem', fontWeight: '800', padding: '0.2rem 0.5rem', borderBottomRightRadius: '8px', zIndex: 10 }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline', marginRight: '2px', marginBottom: '1px' }}><polyline points="20 6 9 17 4 12"></polyline></svg> UTAMA
                                                        </div>
                                                    )}
                                                    <img src={`/storage/${path}`} alt="Foto Insiden" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    
                                                    {/* Hover Actions */}
                                                    <div className="gallery-actions" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: 0, transition: 'opacity 0.2s' }}>
                                                        {!isPrimary && (
                                                            <button type="button" onClick={() => setData('primary_foto', idx)} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#FFF', color: '#DC2626', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                                            </button>
                                                        )}
                                                        <button type="button" onClick={() => removeExistingFile(idx, 'existing_foto')} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#EF4444', color: '#FFF', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        {/* New Files */}
                                        {data.foto.map((file, idx) => {
                                            const actualIdx = data.existing_foto.length + idx;
                                            const isPrimary = data.primary_foto === actualIdx;
                                            return (
                                                <div key={`new-foto-${idx}`} className="gallery-item group" style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', border: isPrimary ? '2px solid #DC2626' : '1px solid var(--border)' }}>
                                                    {isPrimary && (
                                                        <div style={{ position: 'absolute', top: '0', left: '0', background: '#DC2626', color: '#FFF', fontSize: '0.65rem', fontWeight: '800', padding: '0.2rem 0.5rem', borderBottomRightRadius: '8px', zIndex: 10 }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline', marginRight: '2px', marginBottom: '1px' }}><polyline points="20 6 9 17 4 12"></polyline></svg> UTAMA
                                                        </div>
                                                    )}
                                                    <img src={URL.createObjectURL(file)} alt="Foto Baru" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    
                                                    {/* Hover Actions */}
                                                    <div className="gallery-actions" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: 0, transition: 'opacity 0.2s' }}>
                                                        {!isPrimary && (
                                                            <button type="button" onClick={() => setData('primary_foto', actualIdx)} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#FFF', color: '#DC2626', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                                            </button>
                                                        )}
                                                        <button type="button" onClick={() => removeNewFile(idx, 'foto')} style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#EF4444', color: '#FFF', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        
                                        {/* Upload Button */}
                                        <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '120px', height: '120px', cursor: 'pointer', background: '#F8FAFC', border: '1px dashed #CBD5E1', borderRadius: '12px', transition: 'border-color 0.2s, background-color 0.2s' }} className="hover:border-blue-400 hover:bg-blue-50">
                                            {data.existing_foto.length === 0 && data.foto.length === 0 ? (
                                                <>
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" style={{ marginBottom: '0.5rem' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                                    <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#64748B' }}>Unggah Foto</span>
                                                </>
                                            ) : (
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                            )}
                                            <input type="file" multiple accept="image/*" onChange={e => handleFileSelect(e, 'foto')} style={{ display: 'none' }} />
                                        </label>
                                    </div>
                                    <InputError message={errors.foto} style={{ width: '100%', marginTop: '0.5rem' }} />
                                </div>
                            </div>

                            <style>{`
                                .gallery-item:hover .gallery-actions {
                                    opacity: 1 !important;
                                }
                            `}</style>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginTop: '0.5rem', display: 'flex', justifySelf: 'flex-end', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button type="submit" disabled={processing} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.75rem 2rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: processing ? 'not-allowed' : 'pointer', opacity: processing ? 0.7 : 1, boxShadow: '0 4px 6px rgba(16, 185, 129, 0.2)' }}>
                                    {processing ? 'Menyimpan...' : (isEdit ? 'Update Laporan' : 'Simpan Laporan')}
                                </button>
                            </div>
                        </form>
                    </div>
            </div>
        </AuthenticatedLayout>
    );
}
