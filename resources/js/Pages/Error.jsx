import { Head, Link } from '@inertiajs/react';

export default function ErrorPage({ status }) {
    const getErrorContent = () => {
        switch (status) {
            case 404:
                return {
                    title: 'Halaman Tidak Ditemukan',
                    description: 'Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.',
                    icon: (
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                    )
                };
            case 403:
                return {
                    title: 'Akses Ditolak',
                    description: 'Maaf, Anda tidak memiliki izin untuk mengakses halaman ini.',
                    icon: (
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                    )
                };
            case 503:
                return {
                    title: 'Layanan Tidak Tersedia',
                    description: 'Maaf, sistem sedang dalam pemeliharaan. Silakan coba lagi nanti.',
                    icon: (
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                            <line x1="12" y1="22.08" x2="12" y2="12"></line>
                        </svg>
                    )
                };
            default:
                return {
                    title: 'Terjadi Kesalahan',
                    description: 'Maaf, terjadi kesalahan internal pada server kami.',
                    icon: (
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="15" y1="9" x2="9" y2="15"></line>
                            <line x1="9" y1="9" x2="15" y2="15"></line>
                        </svg>
                    )
                };
        }
    };

    const content = getErrorContent();

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8FAFC', fontFamily: "'Inter', sans-serif" }}>
            <Head title={`${status} - ${content.title}`} />
            
            <div style={{ background: '#FFF', padding: '4rem 3rem', borderRadius: '32px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', textAlign: 'center', maxWidth: '500px', width: '90%', border: '1px solid #E2E8F0' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                    <div style={{ background: '#F1F5F9', padding: '1.5rem', borderRadius: '50%' }}>
                        {content.icon}
                    </div>
                </div>
                
                <h1 style={{ fontSize: '4rem', fontWeight: '900', color: '#1E293B', margin: '0 0 0.5rem 0', lineHeight: 1 }}>{status}</h1>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#334155', margin: '0 0 1rem 0' }}>{content.title}</h2>
                <p style={{ fontSize: '1rem', color: '#64748B', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                    {content.description}
                </p>
                
                <Link 
                    href="/" 
                    style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        background: '#BC4110', 
                        color: '#FFF', 
                        padding: '1rem 2rem', 
                        borderRadius: '50px', 
                        textDecoration: 'none', 
                        fontWeight: '800',
                        fontSize: '1rem',
                        boxShadow: '0 4px 14px rgba(188, 65, 16, 0.3)',
                        transition: 'all 0.2s'
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                    Kembali ke Beranda
                </Link>
            </div>
        </div>
    );
}
