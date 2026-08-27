import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';

export default function Edit({ company }) {
    const { data, setData, post, processing, errors } = useForm({
        nama_perusahaan: company.nama_perusahaan || '',
        email: company.email || '',
        telepon: company.telepon || '',
        alamat: company.alamat || '',
        npwp: company.npwp || '',
        logo: null,
    });

    const logoPreviewUrl = data.logo 
        ? URL.createObjectURL(data.logo) 
        : (company.logo ? `/storage/${company.logo}` : null);

    const submit = (e) => {
        e.preventDefault();
        // Since we are uploading a file and this is an "update" action, we use POST
        // Laravel Inertia file upload usually requires POST method even for updates
        post(route('company.update'), {
            forceFormData: true,
            _method: 'patch', // Inertia way if needed, but in our route we set it to post, let's just use post route without spoofing if our route is post
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Edit Perusahaan — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Edit Profil Perusahaan</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Perbarui informasi detail mengenai perusahaan Anda.</p>
                        </div>
                        <div className="header-action-links">
                            <Link href={route('company.show')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                        </div>
                    </div>

                    <div className="assignments-panel" style={{ padding: '2rem' }}>
                        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Logo Upload Section */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '0.5rem' }}>
                                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#F3F4F6', border: '1px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
                                    {logoPreviewUrl ? (
                                        <img src={logoPreviewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                    )}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Logo Perusahaan (Opsional)</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>Format .jpg atau .png. Ukuran maksimal 2MB.</p>
                                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                                        <label style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer', display: 'inline-block' }}>
                                            Unggah Logo
                                            <input 
                                                type="file" 
                                                accept="image/*" 
                                                style={{ display: 'none' }} 
                                                onChange={e => setData('logo', e.target.files[0])}
                                            />
                                        </label>
                                        {data.logo && (
                                            <button 
                                                type="button" 
                                                onClick={() => setData('logo', null)} 
                                                style={{ background: '#FEF2F2', color: '#DC2626', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}
                                            >
                                                Batal Ubah
                                            </button>
                                        )}
                                    </div>
                                    <InputError message={errors.logo} style={{ marginTop: '0.5rem' }} />
                                </div>
                            </div>

                            {/* Form Fields */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Nama Perusahaan <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.nama_perusahaan} 
                                            onChange={e => setData('nama_perusahaan', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Masukkan nama perusahaan"
                                        />
                                        <InputError message={errors.nama_perusahaan} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                                
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Alamat Email</label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="email" 
                                            value={data.email} 
                                            onChange={e => setData('email', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="email@perusahaan.com"
                                        />
                                        <InputError message={errors.email} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Nomor Telepon / WA</label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.telepon} 
                                            onChange={e => setData('telepon', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Contoh: 021-1234567"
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
                                            placeholder="Masukkan alamat lengkap perusahaan"
                                        />
                                        <InputError message={errors.alamat} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>NPWP</label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.npwp} 
                                            onChange={e => setData('npwp', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Contoh: 12.345.678.9-012.000"
                                        />
                                        <InputError message={errors.npwp} style={{ marginTop: '0.5rem' }} />
                                    </div>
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
