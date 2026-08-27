import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm, Head } from '@inertiajs/react';
import { useRef, useState } from 'react';
import InputError from '@/Components/InputError';
import Select from 'react-select';

const jenisOptions = [
    { value: 'Minibus / MPV', label: 'Minibus / MPV' },
    { value: 'SUV', label: 'SUV' },
    { value: 'Hatchback / City Car', label: 'Hatchback / City Car' },
    { value: 'Pick Up', label: 'Pick Up' },
    { value: 'Truk Engkel', label: 'Truk Engkel' },
    { value: 'Truk Fuso', label: 'Truk Fuso' },
    { value: 'Bus', label: 'Bus' },
    { value: 'Sepeda Motor', label: 'Sepeda Motor' },
];

export default function Edit({ vehicle }) {
    const fileInputRef = useRef(null);
    const [hoveredIndex, setHoveredIndex] = useState(null); // format: 'existing_id' or 'new_index'

    // Determine initial main image id
    const initialMainImage = vehicle.images?.find(img => img.is_utama);
    const initialUtamaId = initialMainImage ? initialMainImage.id : (vehicle.images?.[0]?.id || null);

    const { data, setData, post, processing, errors, transform } = useForm({
        _method: 'patch',
        plat_nomor: vehicle.plat_nomor || '',
        merk: vehicle.merk || '',
        model: vehicle.model || '',
        warna: vehicle.warna || '',
        tahun: vehicle.tahun || new Date().getFullYear(),
        jenis: vehicle.jenis || '',
        status: vehicle.status || 'Tersedia',
        catatan: vehicle.catatan || '',
        photoItems: [], // New photo uploads [{ file, preview }]
        existingImages: vehicle.images || [], // Stored images
        remove_image_ids: [],
        utama_id: initialUtamaId // Tracks which ID or 'new_index' is main
    });

    const triggerFileSelect = () => {
        fileInputRef.current.click();
    };

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        const newItems = files.map(file => ({
            file,
            preview: URL.createObjectURL(file)
        }));

        const updatedItems = [...data.photoItems, ...newItems];
        
        setData(data => {
            const nextData = { ...data, photoItems: updatedItems };
            // If no photo was main, set first new photo as main
            if (!data.utama_id && data.existingImages.length === 0) {
                nextData.utama_id = 'new_0';
            }
            return nextData;
        });
    };

    const removeNewPhoto = (index) => {
        const items = [...data.photoItems];
        items.splice(index, 1);
        
        setData(data => {
            let nextUtama = data.utama_id;
            const currentNewUtamaStr = `new_${index}`;

            if (data.utama_id === currentNewUtamaStr) {
                // If deleted main, fallback to first existing image, or first new image
                if (data.existingImages.length > 0) {
                    nextUtama = data.existingImages[0].id;
                } else if (items.length > 0) {
                    nextUtama = 'new_0';
                } else {
                    nextUtama = null;
                }
            } else if (typeof data.utama_id === 'string' && data.utama_id.startsWith('new_')) {
                // Shift indices of new uploads
                const uIndex = parseInt(data.utama_id.split('_')[1], 10);
                if (uIndex > index) {
                    nextUtama = `new_${uIndex - 1}`;
                }
            }

            return {
                ...data,
                photoItems: items,
                utama_id: nextUtama
            };
        });
    };

    const removeExistingPhoto = (id) => {
        const remaining = data.existingImages.filter(img => img.id !== id);
        
        setData(data => {
            let nextUtama = data.utama_id;
            if (data.utama_id === id) {
                // If deleted main, fallback to first remaining existing image, or first new image
                if (remaining.length > 0) {
                    nextUtama = remaining[0].id;
                } else if (data.photoItems.length > 0) {
                    nextUtama = 'new_0';
                } else {
                    nextUtama = null;
                }
            }

            return {
                ...data,
                existingImages: remaining,
                remove_image_ids: [...data.remove_image_ids, id],
                utama_id: nextUtama
            };
        });
    };

    const setAsUtama = (idOrNewStr) => {
        setData('utama_id', idOrNewStr);
    };

    const submit = (e) => {
        e.preventDefault();
        
        transform((data) => ({
            ...data,
            fotos: data.photoItems.map(item => item.file),
            utama_id: data.utama_id,
            remove_image_ids: data.remove_image_ids
        }));

        post(route('vehicles.update', vehicle.id), {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Edit Kendaraan — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Edit Data Kendaraan</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Perbarui spesifikasi atau kelola galeri foto armada Anda.</p>
                        </div>
                        <div className="header-action-links">
                            <Link href={route('vehicles.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                        </div>
                    </div>

                    <div className="assignments-panel" style={{ padding: '2rem' }}>
                        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            
                            {/* Specifications Section */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Spesifikasi Utama</h3>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Plat Nomor <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.plat_nomor} 
                                            onChange={e => setData('plat_nomor', e.target.value.toUpperCase())} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', textTransform: 'uppercase' }} 
                                            placeholder="Contoh: B 1234 ABC"
                                        />
                                        <InputError message={errors.plat_nomor} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Merk Kendaraan <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.merk} 
                                            onChange={e => setData('merk', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Contoh: Toyota, Honda, Mitsubishi"
                                        />
                                        <InputError message={errors.merk} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Model / Tipe <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.model} 
                                            onChange={e => setData('model', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Contoh: Avanza 1.5 G, L300 Pick Up"
                                        />
                                        <InputError message={errors.model} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                {/* Warna */}
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Warna Kendaraan</label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.warna}
                                            onChange={e => setData('warna', e.target.value)}
                                            placeholder="Contoh: Putih, Hitam, Merah"
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                        />
                                        <InputError message={errors.warna} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Tahun Pembuatan <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="number" 
                                            value={data.tahun} 
                                            onChange={e => setData('tahun', e.target.value)} 
                                            min="1990"
                                            max={new Date().getFullYear() + 1}
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Contoh: 2022"
                                        />
                                        <InputError message={errors.tahun} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Jenis Kendaraan <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <Select 
                                            options={jenisOptions}
                                            value={jenisOptions.find(o => o.value === data.jenis) || null}
                                            onChange={option => setData('jenis', option ? option.value : '')}
                                            placeholder="Pilih atau ketik jenis kendaraan..."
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
                                        <InputError message={errors.jenis} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Status <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', width: '100%' }}>
                                            {['Tersedia', 'Digunakan', 'Di Bengkel'].map(status => {
                                                const isSelected = data.status === status;
                                                return (
                                                    <label 
                                                        key={status} 
                                                        style={{ 
                                                            border: `2px solid ${isSelected ? 'var(--button-bg)' : 'var(--border)'}`, 
                                                            background: isSelected ? '#E8F8F5' : '#FFF',
                                                            borderRadius: '12px', 
                                                            padding: '0.75rem 1rem', 
                                                            cursor: 'pointer', 
                                                            display: 'flex', 
                                                            alignItems: 'center', 
                                                            gap: '0.75rem',
                                                            transition: 'all 0.2s ease',
                                                            boxShadow: isSelected ? '0 4px 12px rgba(0, 169, 132, 0.1)' : 'none'
                                                        }}
                                                    >
                                                        <input 
                                                            type="radio" 
                                                            name="status" 
                                                            value={status} 
                                                            checked={isSelected}
                                                            onChange={e => setData('status', e.target.value)}
                                                            style={{ display: 'none' }} 
                                                        />
                                                        <div style={{ color: isSelected ? 'var(--button-bg)' : '#9CA3AF', transition: 'color 0.2s ease' }}>
                                                            {status === 'Tersedia' ? (
                                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                            ) : status === 'Digunakan' ? (
                                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                                                            ) : (
                                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"></path></svg>
                                                            )}
                                                        </div>
                                                        <span style={{ fontSize: '0.85rem', fontWeight: '700', color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                                                            {status}
                                                        </span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                        <InputError message={errors.status} style={{ marginTop: '0.5rem' }} />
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
                                            placeholder="Opsional: Misal nomor mesin, warna kendaraan, dll"
                                        />
                                        <InputError message={errors.catatan} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </div>

                            {/* Media Gallery Section */}
                            <div style={{ display: 'flex', gap: '2rem', padding: '1rem 0' }}>
                                <div style={{ width: '200px', flexShrink: 0 }}>
                                    <h3 style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                        GALERI MEDIA
                                    </h3>
                                </div>

                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                                        
                                        {/* Hidden Input File */}
                                        <input 
                                            type="file" 
                                            ref={fileInputRef} 
                                            onChange={handleFileSelect} 
                                            accept="image/*" 
                                            multiple 
                                            style={{ display: 'none' }} 
                                        />

                                        {/* Render Existing Stored Photos */}
                                        {data.existingImages.map((img) => {
                                            const isUtama = data.utama_id === img.id;
                                            const isHovered = hoveredIndex === `existing_${img.id}`;

                                            return (
                                                <div 
                                                    key={img.id}
                                                    onMouseEnter={() => setHoveredIndex(`existing_${img.id}`)}
                                                    onMouseLeave={() => setHoveredIndex(null)}
                                                    style={{ 
                                                        position: 'relative', 
                                                        width: '120px', 
                                                        height: '120px', 
                                                        borderRadius: '16px', 
                                                        border: isUtama ? '2px solid #10B981' : '1px solid var(--border)', 
                                                        overflow: 'hidden',
                                                        boxSizing: 'border-box',
                                                        transition: 'all 0.2s ease',
                                                        background: '#FFF'
                                                    }}
                                                >
                                                    {/* Image */}
                                                    <img src={`/storage/${img.path}`} alt="Existing" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

                                                    {/* Utama Badge */}
                                                    {isUtama && (
                                                        <div style={{ 
                                                            position: 'absolute', 
                                                            top: '6px', 
                                                            left: '6px', 
                                                            background: '#10B981', 
                                                            color: '#FFF', 
                                                            padding: '3px 8px', 
                                                            borderRadius: '50px', 
                                                            fontSize: '9px', 
                                                            fontWeight: '800', 
                                                            display: 'flex', 
                                                            alignItems: 'center', 
                                                            gap: '3px',
                                                            boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                                                        }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                            UTAMA
                                                        </div>
                                                    )}

                                                    {/* Hover Overlay Controls */}
                                                    <div style={{ 
                                                        position: 'absolute', 
                                                        top: 0, left: 0, right: 0, bottom: 0, 
                                                        background: 'rgba(0, 0, 0, 0.4)', 
                                                        display: 'flex', 
                                                        flexDirection: 'column',
                                                        justifyContent: 'center', 
                                                        alignItems: 'center', 
                                                        gap: '8px',
                                                        opacity: isHovered ? 1 : 0,
                                                        transition: 'opacity 0.2s ease',
                                                        zIndex: 2
                                                    }}>
                                                        {/* Set Utama Button */}
                                                        {!isUtama && (
                                                            <button 
                                                                type="button"
                                                                onClick={() => setAsUtama(img.id)}
                                                                style={{ 
                                                                    background: '#FFF', 
                                                                    color: '#10B981', 
                                                                    border: 'none', 
                                                                    width: '28px', 
                                                                    height: '28px', 
                                                                    borderRadius: '6px', 
                                                                    display: 'flex', 
                                                                    alignItems: 'center', 
                                                                    justifyContent: 'center',
                                                                    cursor: 'pointer',
                                                                    transition: 'all 0.15s ease'
                                                                }}
                                                                title="Jadikan Foto Utama"
                                                            >
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                                            </button>
                                                        )}

                                                        {/* Delete Button */}
                                                        <button 
                                                            type="button"
                                                            onClick={() => removeExistingPhoto(img.id)}
                                                            style={{ 
                                                                background: '#EF4444', 
                                                                color: '#FFF', 
                                                                border: 'none', 
                                                                width: '28px', 
                                                                height: '28px', 
                                                                borderRadius: '6px', 
                                                                display: 'flex', 
                                                                alignItems: 'center', 
                                                                justifyContent: 'center',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.15s ease'
                                                            }}
                                                            title="Hapus Foto"
                                                        >
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}

                                        {/* Render New Photo Uploads */}
                                        {data.photoItems.map((item, index) => {
                                            const isUtama = data.utama_id === `new_${index}`;
                                            const isHovered = hoveredIndex === `new_${index}`;

                                            return (
                                                <div 
                                                    key={index}
                                                    onMouseEnter={() => setHoveredIndex(`new_${index}`)}
                                                    onMouseLeave={() => setHoveredIndex(null)}
                                                    style={{ 
                                                        position: 'relative', 
                                                        width: '120px', 
                                                        height: '120px', 
                                                        borderRadius: '16px', 
                                                        border: isUtama ? '2px solid #10B981' : '1px solid var(--border)', 
                                                        overflow: 'hidden',
                                                        boxSizing: 'border-box',
                                                        transition: 'all 0.2s ease',
                                                        background: '#FFF'
                                                    }}
                                                >
                                                    {/* Image */}
                                                    <img src={item.preview} alt="New Upload" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

                                                    {/* Utama Badge */}
                                                    {isUtama && (
                                                        <div style={{ 
                                                            position: 'absolute', 
                                                            top: '6px', 
                                                            left: '6px', 
                                                            background: '#10B981', 
                                                            color: '#FFF', 
                                                            padding: '3px 8px', 
                                                            borderRadius: '50px', 
                                                            fontSize: '9px', 
                                                            fontWeight: '800', 
                                                            display: 'flex', 
                                                            alignItems: 'center', 
                                                            gap: '3px',
                                                            boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                                                        }}>
                                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                            UTAMA
                                                        </div>
                                                    )}

                                                    {/* Hover Overlay Controls */}
                                                    <div style={{ 
                                                        position: 'absolute', 
                                                        top: 0, left: 0, right: 0, bottom: 0, 
                                                        background: 'rgba(0, 0, 0, 0.4)', 
                                                        display: 'flex', 
                                                        flexDirection: 'column',
                                                        justifyContent: 'center', 
                                                        alignItems: 'center', 
                                                        gap: '8px',
                                                        opacity: isHovered ? 1 : 0,
                                                        transition: 'opacity 0.2s ease',
                                                        zIndex: 2
                                                    }}>
                                                        {/* Set Utama Button */}
                                                        {!isUtama && (
                                                            <button 
                                                                type="button"
                                                                onClick={() => setAsUtama(`new_${index}`)}
                                                                style={{ 
                                                                    background: '#FFF', 
                                                                    color: '#10B981', 
                                                                    border: 'none', 
                                                                    width: '28px', 
                                                                    height: '28px', 
                                                                    borderRadius: '6px', 
                                                                    display: 'flex', 
                                                                    alignItems: 'center', 
                                                                    justifyContent: 'center',
                                                                    cursor: 'pointer',
                                                                    transition: 'all 0.15s ease'
                                                                }}
                                                                title="Jadikan Foto Utama"
                                                            >
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                                            </button>
                                                        )}

                                                        {/* Delete Button */}
                                                        <button 
                                                            type="button"
                                                            onClick={() => removeNewPhoto(index)}
                                                            style={{ 
                                                                background: '#EF4444', 
                                                                color: '#FFF', 
                                                                border: 'none', 
                                                                width: '28px', 
                                                                height: '28px', 
                                                                borderRadius: '6px', 
                                                                display: 'flex', 
                                                                alignItems: 'center', 
                                                                justifyContent: 'center',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.15s ease'
                                                            }}
                                                            title="Hapus Foto"
                                                        >
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}

                                        {/* Add / Upload dashed Box (Empty or Add More) */}
                                        <div 
                                            onClick={triggerFileSelect}
                                            style={{ 
                                                width: '120px', 
                                                height: '120px', 
                                                borderRadius: '16px', 
                                                border: '2px dashed #CBD5E1', 
                                                background: '#F8FAFC',
                                                display: 'flex', 
                                                flexDirection: 'column', 
                                                alignItems: 'center', 
                                                justifyContent: 'center', 
                                                cursor: 'pointer',
                                                transition: 'all 0.2s ease',
                                                color: '#64748B',
                                                gap: '6px',
                                                boxSizing: 'border-box'
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--button-bg)'; e.currentTarget.style.color = 'var(--button-bg)'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#CBD5E1'; e.currentTarget.style.color = '#64748B'; }}
                                        >
                                            {data.existingImages.length === 0 && data.photoItems.length === 0 ? (
                                                <>
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 16 12 12 8 16"></polyline><line x1="12" y1="12" x2="12" y2="21"></line><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"></path><polyline points="16 16 12 12 8 16"></polyline></svg>
                                                    <span style={{ fontSize: '11px', fontWeight: '700' }}>Unggah Foto</span>
                                                </>
                                            ) : (
                                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                            )}
                                        </div>
                                    </div>
                                    <InputError message={errors.fotos} style={{ marginTop: '0.5rem' }} />
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                                <button type="submit" disabled={processing} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.75rem 2rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: processing ? 'not-allowed' : 'pointer', opacity: processing ? 0.7 : 1 }}>
                                    {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </form>
                    </div>
            </div>
        </AuthenticatedLayout>
    );
}
