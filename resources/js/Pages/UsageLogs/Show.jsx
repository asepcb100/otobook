import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function Show({ auth, usageLog }) {
    const handleSelesaikan = (e) => {
        e.preventDefault();
        Swal.fire({
            title: 'Selesaikan Pemakaian?',
            html: `
                <div style="text-align: left; font-size: 0.9rem; margin-bottom: 1.5rem; background: #F8FAFC; padding: 1rem; border-radius: 12px; border: 1px solid var(--border);">
                    <div style="margin-bottom: 0.5rem;"><span style="color: var(--text-secondary); width: 80px; display: inline-block;">Kendaraan</span> <strong>${usageLog.vehicle.plat_nomor} (${usageLog.vehicle.merk})</strong></div>
                    <div style="margin-bottom: 0.5rem;"><span style="color: var(--text-secondary); width: 80px; display: inline-block;">Tujuan</span> <strong>${usageLog.tujuan}</strong></div>
                    <div><span style="color: var(--text-secondary); width: 80px; display: inline-block;">KM Awal</span> <strong>${new Intl.NumberFormat('id-ID').format(usageLog.km_awal)} km</strong></div>
                </div>
                <div style="text-align: left; margin-bottom: 1rem;">
                    <label style="font-weight: 800; font-size: 0.85rem; color: var(--text-primary); display: block; margin-bottom: 0.5rem;">KM Akhir <span style="color: red;">*</span></label>
                    <input id="swal-km-akhir" type="text" class="swal2-input" placeholder="Masukkan angka KM akhir..." style="margin: 0; width: 100%; box-sizing: border-box; font-size: 1rem;">
                    <div id="km-error" style="color: #DC2626; font-size: 0.8rem; margin-top: 0.5rem; display: none; font-weight: 600;"></div>
                </div>
                <div style="text-align: left;">
                    <label style="font-weight: 800; font-size: 0.85rem; color: var(--text-primary); display: block; margin-bottom: 0.5rem;">Catatan Tambahan</label>
                    <textarea id="swal-catatan" class="swal2-textarea" placeholder="Tambahkan catatan operasional jika ada..." style="margin: 0; width: 100%; box-sizing: border-box; font-size: 0.9rem; min-height: 80px;"></textarea>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Simpan',
            cancelButtonText: 'Batal',
            customClass: {
                popup: 'custom-swal-popup',
                title: 'custom-swal-title',
                confirmButton: 'custom-swal-confirm',
                cancelButton: 'custom-swal-cancel',
                actions: 'custom-swal-actions'
            },
            buttonsStyling: false,
            didOpen: () => {
                const input = document.getElementById('swal-km-akhir');
                const errorDiv = document.getElementById('km-error');
                input.addEventListener('input', (e) => {
                    let val = e.target.value.replace(/[^0-9]/g, '');
                    e.target.value = val.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
                    
                    const km = parseInt(val, 10);
                    if (val && km < usageLog.km_awal) {
                        errorDiv.innerHTML = `KM Akhir tidak boleh kurang dari KM Awal (${new Intl.NumberFormat('id-ID').format(usageLog.km_awal)})`;
                        errorDiv.style.display = 'block';
                        input.style.borderColor = '#DC2626';
                        Swal.disableButtons();
                    } else {
                        errorDiv.style.display = 'none';
                        input.style.borderColor = '';
                        Swal.enableButtons();
                    }
                });
            },
            preConfirm: () => {
                const input = document.getElementById('swal-km-akhir');
                const errorDiv = document.getElementById('km-error');
                const kmAkhirStr = input.value.replace(/\./g, '');
                const catatan = document.getElementById('swal-catatan').value;
                if (!kmAkhirStr) {
                    errorDiv.innerHTML = 'KM Akhir wajib diisi!';
                    errorDiv.style.display = 'block';
                    input.style.borderColor = '#DC2626';
                    return false;
                }
                const kmAkhir = parseInt(kmAkhirStr, 10);
                if (kmAkhir < usageLog.km_awal) {
                    errorDiv.innerHTML = `KM Akhir tidak boleh kurang dari KM Awal (${new Intl.NumberFormat('id-ID').format(usageLog.km_awal)})`;
                    errorDiv.style.display = 'block';
                    input.style.borderColor = '#DC2626';
                    return false;
                }
                return { km_akhir: kmAkhir, catatan: catatan };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                router.put(route('usage-logs.update', usageLog.id), {
                    vehicle_id: usageLog.vehicle_id,
                    tanggal: usageLog.tanggal.split('T')[0],
                    tujuan: usageLog.tujuan,
                    keperluan: usageLog.keperluan,
                    km_awal: usageLog.km_awal,
                    km_akhir: result.value.km_akhir,
                    catatan: result.value.catatan,
                    status: 'Selesai'
                }, {
                    preserveScroll: true
                });
            }
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Detail Log Pemakaian — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    
                <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-primary)' }}>Detail Log Pemakaian</h2>
                        <p className="banner-subtext" style={{ marginTop: '0.15rem' }}>Rincian informasi aktivitas penggunaan kendaraan armada.</p>
                    </div>
                    <div className="header-action-links" style={{ display: 'flex', gap: '0.75rem' }}>
                        <Link href={route('usage-logs.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                            Kembali
                        </Link>
                        {usageLog.status !== 'Selesai' && (
                            <button onClick={handleSelesaikan} style={{ border: 'none', cursor: 'pointer', background: '#10B981', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Selesaikan Pemakaian
                            </button>
                        )}
                    </div>
                </div>

                {/* Two Column Layout */}
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    
                    {/* Left Column - Visual & Stats Card */}
                    <div style={{ flex: '1', minWidth: '300px', background: '#FFF', borderRadius: '20px', border: '1px solid var(--border)', padding: '1.25rem', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
                        {/* Car Image */}
                        <div style={{ width: '100%', height: '160px', marginBottom: '1rem', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden', background: '#F8FAFC' }}>
                            {usageLog.vehicle.images && usageLog.vehicle.images.length > 0 ? (
                                <img src={`/storage/${usageLog.vehicle.images[0].path}`} alt={usageLog.vehicle.merk} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ margin: '0 auto' }}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                        <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>Belum Ada Foto</div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Stats Row */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'center', marginBottom: '1rem' }}>
                            <div style={{ borderRight: '1px solid var(--border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'center', color: '#64748B', marginBottom: '0.25rem' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                </div>
                                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                                    {new Intl.NumberFormat('id-ID').format(usageLog.km_awal)}
                                </div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.15rem' }}>KM Awal</div>
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'center', color: usageLog.km_akhir ? '#059669' : '#DC2626', marginBottom: '0.25rem' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                </div>
                                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: usageLog.km_akhir ? 'var(--text-primary)' : '#DC2626' }}>
                                    {usageLog.km_akhir ? new Intl.NumberFormat('id-ID').format(usageLog.km_akhir) : '-'}
                                </div>
                                <div style={{ fontSize: '0.7rem', color: usageLog.km_akhir ? 'var(--text-secondary)' : '#DC2626', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.15rem' }}>KM Akhir</div>
                            </div>
                        </div>

                        {/* Date Row */}
                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', textAlign: 'center' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                                {new Date(usageLog.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>Tanggal Perjalanan</div>
                        </div>
                    </div>

                    {/* Right Column - Information */}
                    <div style={{ flex: '1.8', minWidth: '350px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        
                        {/* Vehicle Identity Card */}
                        <div style={{ background: '#FFF', borderRadius: '16px', border: '1px solid var(--border)', padding: '1.25rem', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div>
                                    <h1 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0 0 0.15rem 0' }}>{usageLog.vehicle.merk} {usageLog.vehicle.model}</h1>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{usageLog.vehicle.jenis} &bull; Tahun {usageLog.vehicle.tahun}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ display: 'inline-flex', padding: '0.3rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '800', background: usageLog.status === 'Selesai' ? '#D1FAE5' : '#FEF3C7', color: usageLog.status === 'Selesai' ? '#10B981' : '#D97706' }}>
                                        {usageLog.status}
                                    </span>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                                <div>
                                    <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem' }}>Plat Nomor</span>
                                    <strong style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>{usageLog.vehicle.plat_nomor}</strong>
                                </div>
                                <div>
                                    <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem' }}>Pengemudi</span>
                                    <strong style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>{usageLog.user.name}</strong>
                                </div>
                            </div>
                        </div>

                        {/* Usage Details Card */}
                        <div style={{ background: '#FFF', borderRadius: '16px', border: '1px solid var(--border)', padding: '1.25rem', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border)' }}>Detail Perjalanan</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.95rem' }}>
                                
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B', flexShrink: 0 }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                        </div>
                                        <div>
                                            <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem', marginBottom: '0.1rem' }}>Keperluan</span>
                                            <strong style={{ color: 'var(--text-primary)' }}>{usageLog.keperluan}</strong>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B', flexShrink: 0 }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                        </div>
                                        <div>
                                            <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem', marginBottom: '0.1rem' }}>Tujuan</span>
                                            <strong style={{ color: 'var(--text-primary)' }}>{usageLog.tujuan}</strong>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', marginTop: '0.25rem' }}>
                                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B', flexShrink: 0 }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                    </div>
                                    <div>
                                        <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.8rem', marginBottom: '0.1rem' }}>Catatan Tambahan</span>
                                        <strong style={{ color: 'var(--text-primary)' }}>{usageLog.catatan ? usageLog.catatan : 'Tidak ada catatan'}</strong>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
