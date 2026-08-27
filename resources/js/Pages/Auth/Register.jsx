import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Daftar — FleetMonitor" />

            {processing && (
                <div className="loading-overlay">
                    <div className="spinner-container">
                        <svg className="spinner-svg" viewBox="0 0 50 50">
                            <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
                        </svg>
                        <p className="loading-text">Memproses pendaftaran...</p>
                    </div>
                </div>
            )}

            <div className="login-form-wrapper">
                <div className="brand-logo">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                        <circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>
                    </svg>
                    <span>BeFleet</span>
                </div>

                <div className="login-header">
                    <h2 className="login-title">Daftar Akun Baru</h2>
                    <p className="login-subtitle">Bergabunglah dan kelola armada Anda dengan lebih mudah.</p>
                </div>

                <form onSubmit={submit} className="login-form">
                    
                    <div className="login-field">
                        <label htmlFor="name" className="login-label">Nama Lengkap <span className="required">*</span></label>
                        <div className="login-input-wrapper">
                            <span className="login-input-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                            </span>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={data.name}
                                className="login-input"
                                placeholder="Nama Lengkap Anda"
                                autoComplete="name"
                                onChange={(e) => setData('name', e.target.value)}
                            />
                        </div>
                        <InputError message={errors.name} className="login-error" />
                    </div>

                    <div className="login-field">
                        <label htmlFor="email" className="login-label">Email <span className="required">*</span></label>
                        <div className="login-input-wrapper">
                            <span className="login-input-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                            </span>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="login-input"
                                placeholder="hello@fleet.com"
                                autoComplete="username"
                                onChange={(e) => setData('email', e.target.value)}
                            />
                        </div>
                        <InputError message={errors.email} className="login-error" />
                    </div>

                    <div className="login-field">
                        <label htmlFor="password" className="login-label">Password <span className="required">*</span></label>
                        <div className="login-input-wrapper">
                            <span className="login-input-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                            </span>
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={data.password}
                                className="login-input login-input-password"
                                placeholder="Buat password"
                                autoComplete="new-password"
                                onChange={(e) => setData('password', e.target.value)}
                            />
                            <button type="button" className="login-password-toggle" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                ) : (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                )}
                            </button>
                        </div>
                        <InputError message={errors.password} className="login-error" />
                    </div>

                    <div className="login-field">
                        <label htmlFor="password_confirmation" className="login-label">Konfirmasi Password <span className="required">*</span></label>
                        <div className="login-input-wrapper">
                            <span className="login-input-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                            </span>
                            <input
                                id="password_confirmation"
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="password_confirmation"
                                value={data.password_confirmation}
                                className="login-input login-input-password"
                                placeholder="Ulangi password"
                                autoComplete="new-password"
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                            />
                            <button type="button" className="login-password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                {showConfirmPassword ? (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                ) : (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                )}
                            </button>
                        </div>
                        <InputError message={errors.password_confirmation} className="login-error" />
                    </div>

                    <button type="submit" className="login-submit" disabled={processing} style={{ marginTop: '0.5rem' }}>
                        Daftar Akun
                    </button>
                    
                    <div style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.9rem', color: '#64748B' }}>
                        Sudah punya akun? <Link href={route('login')} style={{ color: '#10B981', fontWeight: '800', textDecoration: 'none' }}>Masuk di sini</Link>
                    </div>
                </form>
            </div>
        </GuestLayout>
    );
}
