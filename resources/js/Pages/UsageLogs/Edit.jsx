import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Edit({ auth, usageLog, vehicles }) {
    const { data, setData, put, processing, errors } = useForm({
        vehicle_id: usageLog.vehicle_id,
        tanggal: usageLog.tanggal.split('T')[0],
        tujuan: usageLog.tujuan,
        keperluan: usageLog.keperluan,
        km_awal: usageLog.km_awal,
        km_akhir: usageLog.km_akhir || '',
        catatan: usageLog.catatan || ''
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('usage-logs.update', usageLog.id));
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Selesaikan Pemakaian" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div style={{ background: '#FFF', padding: '2rem', borderRadius: '24px', border: '1px solid #E2E8F0', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem', color: '#1E293B' }}>Selesaikan Pemakaian / Update KM</h3>
                        
                        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>KM Awal</label>
                                    <input 
                                        type="number"
                                        value={data.km_awal}
                                        disabled
                                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #E2E8F0', outline: 'none', background: '#F8FAFC', color: '#94A3B8', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: '700', color: '#10B981' }}>KM Akhir (Saat Selesai)</label>
                                    <input 
                                        type="number"
                                        placeholder="Masukkan KM akhir"
                                        value={data.km_akhir}
                                        onChange={e => setData('km_akhir', e.target.value)}
                                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '2px solid #10B981', outline: 'none', fontSize: '0.9rem' }}
                                        required
                                    />
                                    {errors.km_akhir && <div style={{ color: 'red', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.km_akhir}</div>}
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: '700', color: '#334155' }}>Catatan</label>
                                <textarea 
                                    rows="3"
                                    value={data.catatan}
                                    onChange={e => setData('catatan', e.target.value)}
                                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #E2E8F0', outline: 'none', resize: 'vertical', fontSize: '0.9rem' }}
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                                <Link href={route('usage-logs.index')} style={{ padding: '0.75rem 1.5rem', borderRadius: '50px', background: '#F1F5F9', color: '#64748B', fontWeight: '700', fontSize: '0.85rem', textDecoration: 'none' }}>
                                    Batal
                                </Link>
                                <button disabled={processing} type="submit" style={{ padding: '0.75rem 1.5rem', borderRadius: '50px', background: '#10B981', color: '#FFF', fontWeight: '700', fontSize: '0.85rem', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}>
                                    Simpan & Selesaikan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
