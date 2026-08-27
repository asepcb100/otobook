import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

export default function UpdatePasswordForm({ className = '' }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className={className} style={{ width: '100%' }}>
            <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>Kata Sandi & Keamanan</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Pastikan akun Anda menggunakan kata sandi yang panjang dan acak untuk tetap aman.</p>
            </div>

            <form onSubmit={updatePassword} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Current Password */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Kata Sandi Saat Ini</label>
                    <div style={{ flex: 1 }}>
                        <div style={{ position: 'relative' }}>
                            <input 
                                id="current_password"
                                ref={currentPasswordInput}
                                type={showCurrentPassword ? "text" : "password"}
                                value={data.current_password}
                                onChange={e => setData('current_password', e.target.value)}
                                style={{ width: '100%', padding: '0.75rem 3rem 0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: '#9CA3AF', cursor: 'pointer', display: 'flex' }}
                            >
                                {showCurrentPassword ? (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                ) : (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                )}
                            </button>
                        </div>
                        <InputError message={errors.current_password} className="mt-2" />
                    </div>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0.5rem 0' }} />

                {/* New Password */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Kata Sandi Baru</label>
                    <div style={{ flex: 1 }}>
                        <div style={{ position: 'relative' }}>
                            <input 
                                id="password"
                                ref={passwordInput}
                                type={showPassword ? "text" : "password"}
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                style={{ width: '100%', padding: '0.75rem 3rem 0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: '#9CA3AF', cursor: 'pointer', display: 'flex' }}
                            >
                                {showPassword ? (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                ) : (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                )}
                            </button>
                        </div>
                        <InputError message={errors.password} className="mt-2" />
                    </div>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0.5rem 0' }} />

                {/* Confirm Password */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                    <label style={{ width: '200px', flexShrink: 0, fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '0.8rem' }}>Konfirmasi Kata Sandi</label>
                    <div style={{ flex: 1 }}>
                        <div style={{ position: 'relative' }}>
                            <input 
                                id="password_confirmation"
                                type={showPasswordConfirmation ? "text" : "password"}
                                value={data.password_confirmation}
                                onChange={e => setData('password_confirmation', e.target.value)}
                                style={{ width: '100%', padding: '0.75rem 3rem 0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none', fontSize: '0.9rem' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: '#9CA3AF', cursor: 'pointer', display: 'flex' }}
                            >
                                {showPasswordConfirmation ? (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                ) : (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                )}
                            </button>
                        </div>
                        <InputError message={errors.password_confirmation} className="mt-2" />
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
                        {processing ? 'Menyimpan...' : 'Perbarui Kata Sandi'}
                    </button>
                </div>
            </form>
        </section>
    );
}
