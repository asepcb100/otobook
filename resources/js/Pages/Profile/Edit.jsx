import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { useState } from 'react';

export default function Edit({ mustVerifyEmail, status }) {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <AuthenticatedLayout>
            <Head title="Profil Pengguna — FleetMonitor" />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Profil Pengguna</h2>
                        <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Kelola informasi akun dan preferensi keamanan Anda.</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem', alignItems: 'start' }}>
                    {/* Sidebar Nav */}
                    <div className="assignments-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <button 
                            onClick={() => setActiveTab('profile')}
                            style={{ 
                                padding: '0.8rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                                background: activeTab === 'profile' ? 'var(--button-bg)' : 'transparent', color: activeTab === 'profile' ? '#FFF' : 'var(--text-secondary)'
                            }}
                        >
                            Informasi Profil
                            {activeTab === 'profile' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>}
                        </button>
                        <button 
                            onClick={() => setActiveTab('security')}
                            style={{ 
                                padding: '0.8rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                                background: activeTab === 'security' ? 'var(--button-bg)' : 'transparent', color: activeTab === 'security' ? '#FFF' : 'var(--text-secondary)'
                            }}
                        >
                            Kata Sandi & Keamanan
                            {activeTab === 'security' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>}
                        </button>
                        <button 
                            onClick={() => setActiveTab('danger')}
                            style={{ 
                                padding: '0.8rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '10px', fontSize: '0.9rem', fontWeight: '800', border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                                background: activeTab === 'danger' ? '#FEF2F2' : 'transparent', color: activeTab === 'danger' ? '#DC2626' : 'var(--text-secondary)'
                            }}
                        >
                            Hapus Akun
                            {activeTab === 'danger' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>}
                        </button>
                    </div>

                    {/* Content Area */}
                    <div className="assignments-panel" style={{ padding: '2rem' }}>
                        {activeTab === 'profile' && (
                            <UpdateProfileInformationForm mustVerifyEmail={mustVerifyEmail} status={status} />
                        )}
                        {activeTab === 'security' && (
                            <UpdatePasswordForm />
                        )}
                        {activeTab === 'danger' && (
                            <DeleteUserForm />
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
