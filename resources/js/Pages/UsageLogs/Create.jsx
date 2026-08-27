import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Select from 'react-select';

export default function Create({ auth, vehicles }) {
    const { data, setData, post, processing, errors, transform } = useForm({
        vehicle_id: '',
        tanggal: new Date().toISOString().split('T')[0],
        tujuan: '',
        keperluan: 'Operasional',
        km_awal: '',
        catatan: ''
    });

    const submit = (e) => {
        e.preventDefault();
        
        transform((data) => ({
            ...data,
            km_awal: data.km_awal ? data.km_awal.toString().replace(/\D/g, '') : ''
        }));

        post(route('usage-logs.store'));
    };

    const handleKmAwalChange = (e) => {
        const rawValue = e.target.value.replace(/\D/g, '');
        const formattedValue = rawValue ? new Intl.NumberFormat('id-ID').format(rawValue) : '';
        setData('km_awal', formattedValue);
    };

    const vehicleOptions = vehicles.map(v => ({
        value: v.id,
        label: `${v.plat_nomor} - ${v.merk} ${v.model}`
    }));

    // React-select custom styles to match the input fields
    const customStyles = {
        control: (provided, state) => ({
            ...provided,
            padding: '0.25rem 0.5rem',
            borderRadius: '12px',
            borderColor: state.isFocused ? '#F97316' : 'var(--border)',
            boxShadow: state.isFocused ? '0 0 0 1px #F97316' : 'none',
            '&:hover': {
                borderColor: state.isFocused ? '#F97316' : 'var(--border)'
            },
            fontSize: '0.9rem'
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? '#F97316' : state.isFocused ? '#FFF7ED' : null,
            color: state.isSelected ? 'white' : '#1E293B',
            fontSize: '0.9rem'
        })
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Catat Pemakaian — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Catat Pemakaian Kendaraan</h2>
                        <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Masukkan detail pemakaian awal kendaraan untuk keperluan pencatatan log.</p>
                    </div>
                    <div className="header-action-links">
                        <Link href={route('usage-logs.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                            Kembali
                        </Link>
                    </div>
                </div>

                <div className="assignments-panel" style={{ padding: '2rem' }}>
                    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Detail Pemakaian</h3>

                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Kendaraan <span style={{ color: '#EF4444' }}>*</span></label>
                                <div style={{ flex: 1 }}>
                                    <Select 
                                        options={vehicleOptions}
                                        value={vehicleOptions.find(option => option.value === data.vehicle_id)}
                                        onChange={(option) => setData('vehicle_id', option.value)}
                                        placeholder="Cari atau pilih kendaraan..."
                                        styles={customStyles}
                                    />
                                    {errors.vehicle_id && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.vehicle_id}</div>}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Tanggal Pemakaian <span style={{ color: '#EF4444' }}>*</span></label>
                                <div style={{ flex: 1 }}>
                                    <input 
                                        type="date"
                                        value={data.tanggal}
                                        onChange={e => setData('tanggal', e.target.value)}
                                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                        required
                                    />
                                    {errors.tanggal && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.tanggal}</div>}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Keperluan <span style={{ color: '#EF4444' }}>*</span></label>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                                        {[
                                            {
                                                value: 'Operasional',
                                                label: 'Operasional',
                                                icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                                            },
                                            {
                                                value: 'Pribadi',
                                                label: 'Pribadi',
                                                icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                            },
                                            {
                                                value: 'Service',
                                                label: 'Service',
                                                icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                                            }
                                        ].map((option) => (
                                            <div 
                                                key={option.value}
                                                onClick={() => setData('keperluan', option.value)}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.75rem',
                                                    padding: '1rem',
                                                    borderRadius: '12px',
                                                    border: data.keperluan === option.value ? '2px solid #F97316' : '1px solid var(--border)',
                                                    background: data.keperluan === option.value ? '#FFF7ED' : '#FFF',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s ease',
                                                }}
                                            >
                                                <div style={{ 
                                                    width: '36px', height: '36px', borderRadius: '10px', 
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    background: data.keperluan === option.value ? '#F97316' : '#F1F5F9',
                                                    color: data.keperluan === option.value ? '#FFF' : '#64748B',
                                                    flexShrink: 0
                                                }}>
                                                    {option.icon}
                                                </div>
                                                <div style={{ fontSize: '0.9rem', fontWeight: '700', color: data.keperluan === option.value ? '#C2410C' : '#334155' }}>
                                                    {option.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {errors.keperluan && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.keperluan}</div>}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Tujuan <span style={{ color: '#EF4444' }}>*</span></label>
                                <div style={{ flex: 1 }}>
                                    <input 
                                        type="text"
                                        placeholder="Contoh: Kunjungan Klien PT XYZ"
                                        value={data.tujuan}
                                        onChange={e => setData('tujuan', e.target.value)}
                                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                        required
                                    />
                                    {errors.tujuan && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.tujuan}</div>}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>KM Awal <span style={{ color: '#EF4444' }}>*</span></label>
                                <div style={{ flex: 1 }}>
                                    <input 
                                        type="text"
                                        inputMode="numeric"
                                        placeholder="0"
                                        value={data.km_awal}
                                        onChange={handleKmAwalChange}
                                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                        required
                                    />
                                    {errors.km_awal && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.km_awal}</div>}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Catatan Tambahan</label>
                                <div style={{ flex: 1 }}>
                                    <textarea 
                                        rows="3"
                                        value={data.catatan}
                                        onChange={e => setData('catatan', e.target.value)}
                                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', resize: 'vertical', fontSize: '0.9rem' }}
                                    />
                                    {errors.catatan && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.catatan}</div>}
                                </div>
                            </div>

                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '0.5rem' }}>
                            <Link href={route('usage-logs.index')} style={{ padding: '0.75rem 1.5rem', borderRadius: '50px', background: '#F1F5F9', color: '#64748B', fontWeight: '700', fontSize: '0.85rem', textDecoration: 'none' }}>
                                Batal
                            </Link>
                            <button disabled={processing} type="submit" style={{ padding: '0.75rem 1.5rem', borderRadius: '50px', background: 'var(--button-bg)', color: '#FFF', fontWeight: '700', fontSize: '0.85rem', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(249, 115, 22, 0.2)' }}>
                                Simpan Log
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
