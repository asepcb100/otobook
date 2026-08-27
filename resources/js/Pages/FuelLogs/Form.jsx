import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';

export default function Form({ auth, vehicles, fuelTypes, fuelLog, defaultVehicleId }) {
    const isEditing = !!fuelLog;

    const { data, setData, post, processing, errors } = useForm({
        vehicle_id: fuelLog?.vehicle_id || defaultVehicleId || '',
        fuel_type_id: fuelLog?.fuel_type_id || '',
        tanggal: fuelLog?.tanggal ? fuelLog.tanggal.substring(0, 10) : new Date().toISOString().substring(0, 10),
        liter: fuelLog?.liter || '',
        harga_per_liter: fuelLog?.harga_per_liter || '',
        total_biaya: fuelLog?.total_biaya || '',
        km: fuelLog?.km || '',
        lokasi_spbu: fuelLog?.lokasi_spbu || '',
        catatan: fuelLog?.catatan || '',
        foto_struk: null,
        _method: isEditing ? 'PUT' : 'POST', // for file upload with PUT
    });

    const [inputMode, setInputMode] = useState('nominal');

    useEffect(() => {
        if (data.fuel_type_id) {
            const selectedFuel = fuelTypes.find(f => f.id == data.fuel_type_id);
            if (selectedFuel) {
                setData('harga_per_liter', selectedFuel.harga_per_liter);
            }
        }
    }, [data.fuel_type_id]);

    useEffect(() => {
        const harga = parseFloat(data.harga_per_liter) || 0;
        if (harga > 0) {
            if (inputMode === 'nominal') {
                const total = parseFloat(data.total_biaya) || 0;
                if (total > 0) {
                    const ltr = (total / harga).toFixed(2);
                    if (data.liter !== ltr) setData('liter', ltr);
                }
            } else if (inputMode === 'liter') {
                const ltr = parseFloat(data.liter) || 0;
                if (ltr > 0) {
                    const total = Math.round(ltr * harga);
                    if (data.total_biaya !== total) setData('total_biaya', total);
                }
            }
        }
    }, [data.total_biaya, data.liter, data.harga_per_liter, inputMode]);

    const submit = (e) => {
        e.preventDefault();
        const routeName = isEditing ? route('fuel-logs.update', fuelLog.id) : route('fuel-logs.store');
        post(routeName);
    };

    return (
        <AuthenticatedLayout>
            <Head title={isEditing ? 'Edit BBM — OtoMonitor' : 'Catat BBM — OtoMonitor'} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
                <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginTop: '1rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                            {isEditing ? 'Edit Riwayat BBM' : 'Catat Pengisian BBM'}
                        </h2>
                        <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>
                            Isi formulir di bawah dengan lengkap dan benar.
                        </p>
                    </div>
                    <div className="header-action-links" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Link href={route('fuel-logs.index')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '700', padding: '0.5rem 1rem', background: '#F3F4F6', borderRadius: '50px' }}>
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                            Kembali
                        </Link>
                    </div>
                </div>

                <div className="assignments-panel" style={{ padding: '2.5rem', background: '#FFF', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        
                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                            <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Kendaraan <span style={{ color: '#EF4444' }}>*</span></label>
                            <div style={{ flex: 1 }}>
                                <select 
                                    value={data.vehicle_id} 
                                    onChange={e => setData('vehicle_id', e.target.value)} 
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                                    required
                                >
                                    <option value="">-- Pilih Kendaraan --</option>
                                    {vehicles.map(v => (
                                        <option key={v.id} value={v.id}>{v.plat_nomor} - {v.merk} {v.model}</option>
                                    ))}
                                </select>
                                <InputError message={errors.vehicle_id} style={{ marginTop: '0.5rem' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                            <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Tanggal <span style={{ color: '#EF4444' }}>*</span></label>
                            <div style={{ flex: 1 }}>
                                <input 
                                    type="date" 
                                    value={data.tanggal} 
                                    onChange={e => setData('tanggal', e.target.value)} 
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                    required
                                />
                                <InputError message={errors.tanggal} style={{ marginTop: '0.5rem' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                            <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Jenis BBM <span style={{ color: '#EF4444' }}>*</span></label>
                            <div style={{ flex: 1 }}>
                                <select 
                                    value={data.fuel_type_id} 
                                    onChange={e => setData('fuel_type_id', e.target.value)} 
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                                    required
                                >
                                    <option value="">-- Pilih Jenis BBM --</option>
                                    {fuelTypes.map(f => (
                                        <option key={f.id} value={f.id}>{f.nama} (Rp {new Intl.NumberFormat('id-ID').format(f.harga_per_liter)}/L)</option>
                                    ))}
                                </select>
                                <InputError message={errors.fuel_type_id} style={{ marginTop: '0.5rem' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                            <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>KM / Odometer <span style={{ color: '#EF4444' }}>*</span></label>
                            <div style={{ flex: 1 }}>
                                <input 
                                    type="number" 
                                    value={data.km} 
                                    onChange={e => setData('km', e.target.value)} 
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                    placeholder="Misal: 45000"
                                    required
                                    min="0"
                                />
                                <InputError message={errors.km} style={{ marginTop: '0.5rem' }} />
                            </div>
                        </div>

                        <div style={{ height: '1px', background: 'var(--border)', margin: '0.5rem 0' }}></div>

                        {/* Input Mode */}
                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                            <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Metode Input <span style={{ color: '#EF4444' }}>*</span></label>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <label style={{ 
                                        padding: '0.75rem 1rem', borderRadius: '12px', 
                                        border: inputMode === 'nominal' ? '2px solid var(--brand)' : '1px solid var(--border)', 
                                        background: inputMode === 'nominal' ? 'var(--brand-light)' : '#FFF',
                                        color: inputMode === 'nominal' ? 'var(--brand-dark)' : 'var(--text-primary)',
                                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', fontSize: '0.85rem' 
                                    }}>
                                        <input type="radio" name="inputMode" checked={inputMode === 'nominal'} onChange={() => setInputMode('nominal')} style={{ accentColor: 'var(--brand)' }} />
                                        Input Nominal (Rp)
                                    </label>
                                    <label style={{ 
                                        padding: '0.75rem 1rem', borderRadius: '12px', 
                                        border: inputMode === 'liter' ? '2px solid var(--brand)' : '1px solid var(--border)', 
                                        background: inputMode === 'liter' ? 'var(--brand-light)' : '#FFF',
                                        color: inputMode === 'liter' ? 'var(--brand-dark)' : 'var(--text-primary)',
                                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', fontSize: '0.85rem' 
                                    }}>
                                        <input type="radio" name="inputMode" checked={inputMode === 'liter'} onChange={() => setInputMode('liter')} style={{ accentColor: 'var(--brand)' }} />
                                        Input Liter (Fulltank)
                                    </label>
                                </div>
                                {!data.fuel_type_id && <p style={{ fontSize: '0.8rem', color: '#F59E0B', marginTop: '0.5rem', fontWeight: '600' }}>*Pilih Jenis BBM terlebih dahulu agar kalkulasi otomatis berjalan.</p>}
                            </div>
                        </div>

                        {inputMode === 'nominal' ? (
                            <>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Beli (Rp) <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1, position: 'relative' }}>
                                        <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '700' }}>Rp</div>
                                        <input 
                                            type="number" 
                                            value={data.total_biaya} 
                                            onChange={e => setData('total_biaya', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                            placeholder="100000"
                                            required
                                        />
                                        <InputError message={errors.total_biaya} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Estimasi Liter</label>
                                    <div style={{ flex: 1, position: 'relative' }}>
                                        <input 
                                            type="number" 
                                            value={data.liter} 
                                            readOnly 
                                            style={{ width: '100%', padding: '0.75rem 2.5rem 0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', background: '#F9FAFB', color: 'var(--text-secondary)' }}
                                        />
                                        <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '700' }}>L</div>
                                        <InputError message={errors.liter} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Isi Berapa Liter? <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1, position: 'relative' }}>
                                        <input 
                                            type="number" 
                                            step="0.01"
                                            value={data.liter} 
                                            onChange={e => setData('liter', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 2.5rem 0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                            placeholder="35.5"
                                            required
                                        />
                                        <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '700' }}>L</div>
                                        <InputError message={errors.liter} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Estimasi Biaya</label>
                                    <div style={{ flex: 1, position: 'relative' }}>
                                        <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '700' }}>Rp</div>
                                        <input 
                                            type="number" 
                                            value={data.total_biaya} 
                                            readOnly 
                                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', background: '#F9FAFB', color: 'var(--text-secondary)' }}
                                        />
                                        <InputError message={errors.total_biaya} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            </>
                        )}

                        <div style={{ height: '1px', background: 'var(--border)', margin: '0.5rem 0' }}></div>

                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                            <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Lokasi SPBU</label>
                            <div style={{ flex: 1 }}>
                                <input 
                                    type="text" 
                                    value={data.lokasi_spbu} 
                                    onChange={e => setData('lokasi_spbu', e.target.value)} 
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                    placeholder="Opsional (Misal: SPBU Sudirman)"
                                />
                                <InputError message={errors.lokasi_spbu} style={{ marginTop: '0.5rem' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                            <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Foto Struk</label>
                            <div style={{ flex: 1 }}>
                                <input 
                                    type="file" 
                                    onChange={e => setData('foto_struk', e.target.files[0])} 
                                    style={{ width: '100%', padding: '0.6rem 1rem', borderRadius: '12px', border: '1px dashed var(--border)', outline: 'none', fontSize: '0.9rem' }}
                                    accept="image/*"
                                />
                                <InputError message={errors.foto_struk} style={{ marginTop: '0.5rem' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                            <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Catatan</label>
                            <div style={{ flex: 1 }}>
                                <textarea 
                                    value={data.catatan} 
                                    onChange={e => setData('catatan', e.target.value)} 
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', resize: 'vertical' }}
                                    rows="3"
                                    placeholder="Catatan tambahan (opsional)"
                                ></textarea>
                                <InputError message={errors.catatan} style={{ marginTop: '0.5rem' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                            <Link href={route('fuel-logs.index')} style={{ textDecoration: 'none', padding: '0.8rem 2rem', background: '#F3F4F6', color: '#4B5563', borderRadius: '50px', border: 'none', fontWeight: '800', cursor: 'pointer', fontSize: '0.9rem' }}>
                                Batal
                            </Link>
                            <button type="submit" disabled={processing} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.8rem 2rem', borderRadius: '50px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: 'pointer', opacity: processing ? 0.7 : 1 }}>
                                {processing ? 'Menyimpan...' : 'Simpan Pengisian'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
