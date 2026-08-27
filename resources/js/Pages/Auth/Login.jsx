import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk — FleetMonitor" />

            {processing && (
                <div className="loading-overlay">
                    <div className="spinner-container">
                        <svg className="spinner-svg" viewBox="0 0 50 50">
                            <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
                        </svg>
                        <p className="loading-text">Memproses masuk...</p>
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
                    <h2 className="login-title">Masuk ke Akun</h2>
                    <p className="login-subtitle">Selamat datang kembali! Silakan masukkan detail Anda.</p>
                </div>

                {status && <div className="login-status-success">{status}</div>}

                {/* Form moved to the top */}
                <form onSubmit={submit} className="login-form">
                    <div className="login-field">
                        <label htmlFor="email" className="login-label">Email / Username <span className="required">*</span></label>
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
                        <div className="label-row">
                            <label htmlFor="password" className="login-label">Password <span className="required">*</span></label>
                            {canResetPassword && (
                                <Link href={route('password.request')} className="login-forgot">
                                    Lupa password?
                                </Link>
                            )}
                        </div>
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
                                placeholder="Masukkan password"
                                autoComplete="current-password"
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

                    <button type="submit" className="login-submit" disabled={processing}>
                        Masuk
                    </button>
                    
                    <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: '#64748B' }}>
                        Belum punya akun? <Link href={route('register.company')} style={{ color: '#10B981', fontWeight: '800', textDecoration: 'none' }}>Daftar di sini</Link>
                    </div>
                </form>

                <div className="login-divider">
                    <span>ATAU</span>
                </div>
                <p className="demo-accounts-hint">Pilih akun demo di bawah untuk masuk cepat:</p>

                {/* Demo Accounts moved to bottom and split into 3 columns */}
                <div className="demo-accounts-grid">
                    <button type="button" className="demo-btn-pill demo-btn-superadmin" onClick={() => setData({ email: 'superadmin@fleet.com', password: 'password', remember: false })}>
                        <svg className="demo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l10 6.5v7L12 22 2 15.5v-7L12 2z"></path><path d="M12 22v-6.5"></path><path d="M22 8.5l-10 7-10-7"></path></svg>
                        Super Admin
                    </button>
                    <button type="button" className="demo-btn-pill demo-btn-admin" onClick={() => setData({ email: 'admin@fleet.com', password: 'password', remember: false })}>
                        <svg className="demo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        Admin
                    </button>
                    <button type="button" className="demo-btn-pill demo-btn-driver" onClick={() => setData({ email: 'driver@fleet.com', password: 'password', remember: false })}>
                        <svg className="demo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>
                        Driver
                    </button>
                </div>
            </div>
        </GuestLayout>
    );
}
