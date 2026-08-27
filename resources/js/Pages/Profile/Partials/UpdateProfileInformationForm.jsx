import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { useState, useRef } from 'react';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;
    const [avatarPreview, setAvatarPreview] = useState(user.image_avatar ? `/storage/${user.image_avatar}` : null);
    const fileInputRef = useRef(null);

    const { data, setData, post, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
            image_avatar: null,
            _method: 'patch',
        });

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image_avatar', file);
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('profile.update'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <section className={className} style={{ width: '100%' }}>
            <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>Informasi Profil</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Perbarui informasi nama, alamat email, dan foto profil akun Anda.</p>
            </div>

            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Avatar Upload */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.5rem' }}>Foto Profil</label>
                    <div style={{ flex: 1, display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', background: '#F3F4F6', border: '1px solid var(--border)', flexShrink: 0, position: 'relative' }}>
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="Avatar Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF', fontSize: '1.5rem', fontWeight: '800' }}>
                                    {user.name.substring(0, 2).toUpperCase()}
                                </div>
                            )}
                        </div>
                        <div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button 
                                    type="button" 
                                    onClick={() => fileInputRef.current?.click()}
                                    style={{ padding: '0.5rem 1rem', background: '#F3F4F6', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
                                >
                                    Ganti Foto
                                </button>
                                <input 
                                    type="file" 
                                    ref={fileInputRef}
                                    style={{ display: 'none' }}
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                />
                            </div>
                            <InputError className="mt-2" message={errors.image_avatar} />
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>JPG, GIF atau PNG. Maksimal 3MB.</p>
                        </div>
                    </div>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0.5rem 0' }} />

                {/* Name */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Nama Lengkap <span style={{ color: '#EF4444' }}>*</span></label>
                    <div style={{ flex: 1 }}>
                        <input 
                            type="text" 
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                        />
                        <InputError className="mt-2" message={errors.name} />
                    </div>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0.5rem 0' }} />

                {/* Email */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Alamat Email <span style={{ color: '#EF4444' }}>*</span></label>
                    <div style={{ flex: 1 }}>
                        <input 
                            type="email" 
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                        />
                        <InputError className="mt-2" message={errors.email} />

                        {mustVerifyEmail && user.email_verified_at === null && (
                            <div style={{ marginTop: '0.75rem' }}>
                                <p style={{ fontSize: '0.85rem', color: '#B45309', background: '#FEF3C7', padding: '0.75rem 1rem', borderRadius: '8px' }}>
                                    Alamat email Anda belum diverifikasi.
                                    <Link
                                        href={route('verification.send')}
                                        method="post"
                                        as="button"
                                        style={{ marginLeft: '0.5rem', fontWeight: '700', textDecoration: 'underline' }}
                                    >
                                        Klik di sini untuk mengirim ulang email verifikasi.
                                    </Link>
                                </p>

                                {status === 'verification-link-sent' && (
                                    <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', fontWeight: '600', color: '#059669' }}>
                                        Tautan verifikasi baru telah dikirim ke alamat email Anda.
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out duration-300"
                        enterFrom="opacity-0 translate-x-4"
                        leave="transition ease-in-out duration-300"
                        leaveTo="opacity-0 translate-x-4"
                    >
                        <p style={{ fontSize: '0.85rem', fontWeight: '700', color: '#059669', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            Tersimpan.
                        </p>
                    </Transition>

                    <button 
                        type="submit" 
                        disabled={processing}
                        style={{ 
                            background: 'var(--button-bg)', color: '#FFF', padding: '0.75rem 2rem', borderRadius: '50px', 
                            fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: 'pointer', opacity: processing ? 0.7 : 1 
                        }}
                    >
                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </button>
                </div>
            </form>
        </section>
    );
}
