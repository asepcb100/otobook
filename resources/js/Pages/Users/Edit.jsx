import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm, Head } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/Components/InputError';

export default function Edit({ user, roles }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        whatsapp: user.whatsapp || '',
        role_id: user.role_id || '',
        status: user.status || 'Aktif',
        password: '',
        image_avatar: null,
        remove_avatar: false,
        _method: 'put',
    });
    
    // Determine preview URL
    let avatarPreviewUrl = null;
    if (data.image_avatar) {
        avatarPreviewUrl = URL.createObjectURL(data.image_avatar);
    } else if (user.image_avatar && !data.remove_avatar) {
        avatarPreviewUrl = '/storage/' + user.image_avatar;
    }

    const submit = (e) => {
        e.preventDefault();
        post(route('users.update', user.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Edit Pengguna — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Edit Pengguna</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Perbarui detail profil pengguna.</p>
                        </div>
                        <div className="header-action-links">
                            <Link href={route('users.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                        </div>
                    </div>

                    <div className="assignments-panel" style={{ padding: '2rem' }}>
                        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Avatar Upload Section */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '0.5rem' }}>
                                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#F3F4F6', border: '1px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
                                    {avatarPreviewUrl ? (
                                        <img src={avatarPreviewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ fontSize: '2rem', fontWeight: '800', color: '#9CA3AF' }}>
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Foto Profil</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>Format .jpg atau .png. Ukuran maksimal 2MB.</p>
                                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                                        <label style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer', display: 'inline-block' }}>
                                            Unggah Baru
                                            <input 
                                                type="file" 
                                                accept="image/*" 
                                                style={{ display: 'none' }} 
                                                onChange={e => {
                                                    setData('image_avatar', e.target.files[0]);
                                                    setData('remove_avatar', false);
                                                }}
                                            />
                                        </label>
                                        {(data.image_avatar || user.image_avatar) && !data.remove_avatar && (
                                            <button 
                                                type="button" 
                                                onClick={() => {
                                                    setData('image_avatar', null);
                                                    setData('remove_avatar', true);
                                                }} 
                                                style={{ background: '#FEF2F2', color: '#DC2626', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}
                                            >
                                                Hapus
                                            </button>
                                        )}
                                    </div>
                                    <InputError message={errors.image_avatar} style={{ marginTop: '0.5rem' }} />
                                </div>
                            </div>

                            {/* Form Fields */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Nama Lengkap <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.name} 
                                            onChange={e => setData('name', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Masukkan nama lengkap"
                                        />
                                        <InputError message={errors.name} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                                
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Alamat Email <span style={{ color: '#EF4444' }}>*</span></label>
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
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Nomor WhatsApp</label>
                                    <div style={{ flex: 1 }}>
                                        <input 
                                            type="text" 
                                            value={data.whatsapp} 
                                            onChange={e => setData('whatsapp', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Contoh: 08123456789"
                                        />
                                        <InputError message={errors.whatsapp} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                                
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Role (Peran) <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', width: '100%' }}>
                                            {roles.map(role => {
                                                // Ensure type matching for comparison
                                                const isSelected = String(data.role_id) === String(role.id);
                                                return (
                                                    <label 
                                                        key={role.id} 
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
                                                            name="role_id" 
                                                            value={role.id} 
                                                            checked={isSelected}
                                                            onChange={e => setData('role_id', e.target.value)}
                                                            style={{ display: 'none' }} 
                                                        />
                                                        <div style={{ color: isSelected ? 'var(--button-bg)' : '#9CA3AF', transition: 'color 0.2s ease' }}>
                                                            {role.nama_role.toLowerCase().includes('admin') ? (
                                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                                                            ) : role.nama_role.toLowerCase().includes('driver') || role.nama_role.toLowerCase().includes('staff') ? (
                                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path><circle cx="12" cy="16" r="1"></circle></svg>
                                                            ) : (
                                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                                            )}
                                                        </div>
                                                        <span style={{ fontSize: '0.85rem', fontWeight: '700', color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                                                            {role.nama_role}
                                                        </span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                        <InputError message={errors.role_id} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                {/* Status Field */}
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Status <span style={{ color: '#EF4444' }}>*</span></label>
                                    <div style={{ flex: 1 }}>
                                        <select 
                                            value={data.status} 
                                            onChange={e => setData('status', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem', appearance: 'none', backgroundColor: '#FFF' }}
                                        >
                                            <option value="Aktif">Aktif</option>
                                            <option value="Nonaktif">Nonaktif</option>
                                        </select>
                                        <InputError message={errors.status} style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Kata Sandi <span style={{ color: '#9CA3AF', fontSize: '0.75rem', fontWeight: '400', marginLeft: '0.25rem' }}>(Opsional)</span></label>
                                    <div style={{ flex: 1, position: 'relative' }}>
                                        <input 
                                            type={showPassword ? "text" : "password"}
                                            value={data.password} 
                                            onChange={e => setData('password', e.target.value)} 
                                            style={{ width: '100%', padding: '0.75rem 2.5rem 0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }} 
                                            placeholder="Kosongkan jika tidak ingin diubah"
                                        />
                                        <button 
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                        >
                                            {showPassword ? (
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                            ) : (
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                            )}
                                        </button>
                                        <InputError message={errors.password} style={{ marginTop: '0.5rem' }} />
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
