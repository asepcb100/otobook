import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth, canLogin }) {
    return (
        <>
            <Head title="Otobook — Sistem Manajemen Armada Kendaraan">
                <meta name="description" content="BeFleet membantu bisnis Anda mengelola armada kendaraan secara cerdas, efisien, dan real-time. Pantau status, biaya, dan kondisi kendaraan dari satu dasbor terpadu." />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,600;0,700;0,800;0,900;1,700&display=swap" rel="stylesheet" />
            </Head>

            <style>{`
                *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

                :root {
                    --brand: #00B894;
                    --brand-dark: #00896e;
                    --brand-light: #e6f8f4;
                    --text-primary: #1A1A1A;
                    --text-secondary: #555;
                    --text-muted: #888;
                    --border: #E5E7EB;
                    --bg: #FAFAFA;
                }

                body { font-family: 'Nunito', sans-serif; color: var(--text-primary); background: var(--bg); overflow-x: hidden; }

                /* === NAVBAR === */
                .nav {
                    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
                    display: flex; align-items: center; justify-content: space-between;
                    padding: 0 5%; height: 72px;
                    background: rgba(255,255,255,0.9); backdrop-filter: blur(12px);
                    border-bottom: 1px solid rgba(229,231,235,0.6);
                }
                .nav-brand { display: flex; align-items: center; gap: 0.6rem; text-decoration: none; }
                .nav-brand-icon {
                    width: 36px; height: 36px; background: var(--brand); border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                }
                .nav-brand-text { font-size: 1.2rem; font-weight: 900; color: var(--text-primary); letter-spacing: -0.5px; }
                .nav-actions { display: flex; align-items: center; gap: 1rem; }
                .btn-login {
                    text-decoration: none; font-weight: 800; font-size: 0.9rem;
                    padding: 0.5rem 1.25rem; border-radius: 50px;
                    color: var(--brand); border: 2px solid var(--brand);
                    transition: all 0.2s ease;
                }
                .btn-login:hover { background: var(--brand); color: #fff; }
                .btn-cta {
                    text-decoration: none; font-weight: 800; font-size: 0.9rem;
                    padding: 0.55rem 1.5rem; border-radius: 50px;
                    background: var(--brand); color: #fff;
                    transition: all 0.25s ease;
                    box-shadow: 0 4px 15px rgba(0,184,148,0.3);
                }
                .btn-cta:hover { background: var(--brand-dark); transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,184,148,0.35); }

                /* === HERO === */
                .hero {
                    min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr;
                    align-items: center; gap: 4rem; text-align: left;
                    padding: 120px 8% 60px;
                    background: #fff;
                    position: relative; overflow: hidden;
                    max-width: 1440px; margin: 0 auto;
                }
                .hero-content { display: flex; flex-direction: column; align-items: flex-start; padding-right: 2rem; }
                .hero-image-wrapper { position: relative; width: 100%; display: flex; justify-content: flex-end; }
                
                .hero-badge {
                    display: inline-flex; align-items: center; gap: 0.5rem;
                    background: #FEE2E2; color: #B91C1C;
                    padding: 0.4rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 800;
                    margin-bottom: 1.25rem;
                }
                
                .hero h1 {
                    font-size: clamp(1.8rem, 2.8vw, 2.6rem); font-weight: 900; line-height: 1.15;
                    letter-spacing: -0.5px; color: #1E293B; margin-bottom: 1rem;
                }
                .hero p {
                    font-size: 0.9rem; color: #64748B; max-width: 100%;
                    line-height: 1.6; margin-bottom: 1.5rem;
                }

                .hero-stats-box {
                    background: #fff; border-radius: 12px; padding: 1.25rem 1.5rem;
                    display: flex; align-items: center; justify-content: space-between;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.05);
                    border: 1px solid #F1F5F9; margin-bottom: 2rem; width: 100%;
                }
                .hero-stat-item { text-align: center; flex: 1; }
                .hero-stat-item:not(:last-child) { border-right: 1px solid #E2E8F0; }
                .hero-stat-val { font-size: 1.5rem; font-weight: 900; color: #B91C1C; line-height: 1.2; }
                .hero-stat-label { font-size: 0.65rem; font-weight: 700; color: #94A3B8; text-transform: uppercase; letter-spacing: 0.5px; }

                .hero-cta-group { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; }
                .btn-hero-primary {
                    text-decoration: none; font-weight: 800; font-size: 0.9rem;
                    padding: 0.8rem 2rem; border-radius: 10px;
                    background: #C53030; color: #fff;
                    transition: all 0.25s ease;
                    box-shadow: 0 4px 15px rgba(197,48,48,0.2);
                }
                .btn-hero-primary:hover { background: #9B2C2C; transform: translateY(-2px); }
                
                .btn-hero-secondary {
                    text-decoration: none; font-weight: 800; font-size: 0.9rem;
                    padding: 0.8rem 2rem; border-radius: 10px;
                    background: #fff; color: #334155;
                    border: 1px solid #E2E8F0;
                    transition: all 0.25s ease; display: flex; align-items: center; gap: 0.5rem;
                }
                .btn-hero-secondary:hover { background: #F8FAFC; border-color: #CBD5E1; }

                .hero-img-element {
                    width: 100%; max-width: 420px; height: auto; 
                    border-radius: 24px; object-fit: cover;
                    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.15);
                }

                .floating-badge {
                    position: absolute; bottom: 30px; left: 0px;
                    background: #fff; border-radius: 16px; padding: 1rem 1.25rem;
                    display: flex; align-items: center; gap: 0.8rem;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1); border: 1px solid #F1F5F9;
                    z-index: 10;
                }
                .floating-badge-icon {
                    width: 40px; height: 40px; border-radius: 10px; background: #FEF2F2; color: #DC2626;
                    display: flex; align-items: center; justify-content: center;
                }
                .floating-badge-text h4 { font-size: 0.95rem; font-weight: 800; color: #1E293B; margin-bottom: 0.1rem; }
                .floating-badge-text p { font-size: 0.75rem; font-weight: 600; color: #64748B; margin: 0; line-height: 1.2; }


                /* Dashboard Mockup Preview */
                .hero-preview {
                    width: 100%; max-width: 900px; border-radius: 20px;
                    box-shadow: 0 30px 70px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04);
                    overflow: hidden; border: 1px solid var(--border);
                    background: #fff;
                }
                .preview-bar {
                    background: #f4f6f8; padding: 0.75rem 1rem;
                    display: flex; align-items: center; gap: 0.5rem;
                    border-bottom: 1px solid var(--border);
                }
                .preview-dot { width: 10px; height: 10px; border-radius: 50%; }
                .preview-content {
                    display: grid; grid-template-columns: 200px 1fr;
                    height: 320px;
                }
                .preview-sidebar { background: #fff; border-right: 1px solid var(--border); padding: 1rem 0.75rem; display: flex; flex-direction: column; gap: 0.4rem; }
                .preview-sidebar-brand { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 0.6rem; margin-bottom: 0.5rem; }
                .preview-sidebar-logo { width: 22px; height: 22px; background: var(--brand); border-radius: 6px; }
                .preview-sidebar-name { font-size: 0.8rem; font-weight: 900; color: var(--text-primary); }
                .preview-nav-item {
                    display: flex; align-items: center; gap: 0.5rem;
                    padding: 0.45rem 0.75rem; border-radius: 8px;
                    font-size: 0.72rem; font-weight: 700; color: var(--text-muted);
                }
                .preview-nav-item.active { background: var(--brand-light); color: var(--brand-dark); }
                .preview-nav-dot { width: 12px; height: 12px; border-radius: 3px; background: currentColor; opacity: 0.5; }
                .preview-main { padding: 1.25rem; display: flex; flex-direction: column; gap: 1rem; background: #f8fafc; }
                .preview-main-header { font-size: 0.9rem; font-weight: 900; color: var(--text-primary); }
                .preview-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; }
                .preview-stat { background: #fff; border-radius: 10px; padding: 0.75rem; border: 1px solid var(--border); }
                .preview-stat-label { font-size: 0.6rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.3rem; }
                .preview-stat-val { font-size: 1.1rem; font-weight: 900; color: var(--text-primary); }
                .preview-stat-val.green { color: var(--brand); }
                .preview-stat-val.orange { color: #f59e0b; }
                .preview-stat-val.red { color: #ef4444; }
                .preview-table { background: #fff; border-radius: 10px; border: 1px solid var(--border); overflow: hidden; }
                .preview-table-head { display: grid; grid-template-columns: 1fr 1fr 1fr 80px; padding: 0.5rem 0.75rem; background: #f8fafc; border-bottom: 1px solid var(--border); }
                .preview-table-th { font-size: 0.6rem; font-weight: 800; color: var(--text-muted); text-transform: uppercase; }
                .preview-table-row { display: grid; grid-template-columns: 1fr 1fr 1fr 80px; padding: 0.5rem 0.75rem; border-bottom: 1px solid #f3f4f6; align-items: center; }
                .preview-table-td { font-size: 0.65rem; font-weight: 700; color: var(--text-primary); }
                .preview-badge { display: inline-block; padding: 2px 8px; border-radius: 50px; font-size: 0.58rem; font-weight: 800; }
                .preview-badge.green { background: #e8f8f5; color: var(--brand-dark); }
                .preview-badge.yellow { background: #fef3c7; color: #92400e; }
                .preview-badge.red { background: #fef2f2; color: #b91c1c; }

                /* === STATS BAR === */
                .stats-bar {
                    background: var(--brand); padding: 2.5rem 5%;
                    display: grid; grid-template-columns: repeat(4, 1fr);
                    gap: 2rem; text-align: center;
                }
                .stats-bar-item { color: #fff; }
                .stats-bar-val { font-size: 2.2rem; font-weight: 900; letter-spacing: -1px; }
                .stats-bar-label { font-size: 0.85rem; font-weight: 700; opacity: 0.8; margin-top: 0.2rem; }

                /* === FEATURES === */
                .section { padding: 5rem 5%; background: #fff; }
                .section-header { text-align: center; margin-bottom: 3.5rem; }
                .section-eyebrow { font-size: 0.8rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; color: var(--brand); margin-bottom: 0.75rem; }
                .section-title { font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 900; letter-spacing: -0.5px; color: var(--text-primary); margin-bottom: 0.75rem; }
                .section-sub { font-size: 1.05rem; color: var(--text-secondary); max-width: 540px; margin: 0 auto; line-height: 1.7; }

                .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
                .feature-card {
                    border: 1px solid var(--border); border-radius: 18px; padding: 2rem;
                    transition: all 0.25s ease;
                    position: relative; overflow: hidden; background: #fff;
                }
                .feature-card:hover { border-color: var(--card-color, var(--brand)); transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0,0,0,0.06); }
                .feature-card::before {
                    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
                    background: var(--card-color, var(--brand)); transform: scaleX(0); transform-origin: left;
                    transition: transform 0.25s ease;
                }
                .feature-card:hover::before { transform: scaleX(1); }
                .feature-icon {
                    width: 50px; height: 50px; border-radius: 14px;
                    display: flex; align-items: center; justify-content: center;
                    margin-bottom: 1.25rem;
                }
                .feature-title { font-size: 1.05rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.5rem; }
                .feature-desc { font-size: 0.9rem; color: var(--text-secondary); line-height: 1.65; }

                /* === HOW IT WORKS === */
                .how-section { padding: 5rem 5%; background: #f8fafc; }
                .steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; position: relative; }
                .steps-grid::before {
                    content: ''; position: absolute; top: 30px; left: 16%; right: 16%;
                    height: 2px; background: linear-gradient(90deg, var(--brand), var(--brand-light), var(--brand));
                    z-index: 0;
                }
                .step-card { text-align: center; position: relative; z-index: 1; }
                .step-num {
                    width: 60px; height: 60px; border-radius: 50%;
                    background: #fff; border: 3px solid var(--brand);
                    display: flex; align-items: center; justify-content: center;
                    margin: 0 auto 1.25rem; font-size: 1.2rem; font-weight: 900; color: var(--brand);
                    box-shadow: 0 0 0 6px var(--brand-light);
                }
                .step-title { font-size: 1rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.5rem; }
                .step-desc { font-size: 0.88rem; color: var(--text-secondary); line-height: 1.65; max-width: 220px; margin: 0 auto; }

                /* === CTA BANNER === */
                .cta-section {
                    margin: 4rem 5%; border-radius: 24px;
                    background: linear-gradient(135deg, var(--brand) 0%, var(--brand-dark) 100%);
                    padding: 4rem; display: flex; align-items: center; justify-content: space-between;
                    gap: 2rem; position: relative; overflow: hidden;
                }
                .cta-section::before {
                    content: ''; position: absolute; inset: 0;
                    background: radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%);
                    pointer-events: none;
                }
                .cta-left h2 { font-size: 2rem; font-weight: 900; color: #fff; letter-spacing: -0.5px; margin-bottom: 0.5rem; }
                .cta-left p { color: rgba(255,255,255,0.8); font-size: 1rem; line-height: 1.6; }
                .btn-cta-white {
                    text-decoration: none; font-weight: 900; font-size: 0.95rem;
                    padding: 0.85rem 2.25rem; border-radius: 14px;
                    background: #fff; color: var(--brand-dark);
                    transition: all 0.25s ease; white-space: nowrap;
                    display: flex; align-items: center; gap: 0.5rem;
                }
                .btn-cta-white:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.15); }

                /* === FOOTER === */
                .footer { background: #0F172A; color: #94A3B8; font-size: 0.95rem; }
                .footer-top {
                    padding: 5rem 8%; display: grid; grid-template-columns: 2.5fr 1fr 1fr 1.5fr; gap: 3rem;
                    max-width: 1440px; margin: 0 auto;
                }
                .footer-brand { display: flex; align-items: center; gap: 0.6rem; color: #fff; font-weight: 900; font-size: 1.25rem; margin-bottom: 1.25rem; }
                .footer-logo {
                    width: 36px; height: 36px; background: #C53030; border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                }
                .footer-desc { line-height: 1.7; margin-bottom: 1.5rem; max-width: 320px; }
                .footer-links-col h4, .footer-contact-col h4 { color: #fff; font-size: 1.05rem; font-weight: 800; margin-bottom: 1.5rem; }
                .footer-links-col a, .footer-contact-col a {
                    display: block; color: #94A3B8; text-decoration: none; margin-bottom: 0.85rem;
                    transition: color 0.2s ease; font-weight: 600;
                }
                .footer-links-col a:hover, .footer-contact-col a:hover { color: #fff; }
                .footer-wa { display: inline-flex; align-items: center; gap: 0.5rem; color: #fff !important; font-weight: 700; margin-top: 0.5rem; }
                .footer-bottom {
                    padding: 1.5rem 8%; text-align: center; border-top: 1px solid #1E293B;
                    font-size: 0.85rem; font-weight: 600;
                }

                @media (max-width: 992px) {
                    .hero { grid-template-columns: 1fr; text-align: center; gap: 4rem; padding-top: 120px; }
                    .hero-content { align-items: center; padding-right: 0; }
                    .hero-cta-group { justify-content: center; }
                    .floating-badge { left: 20px; bottom: -20px; }
                }

                @media (max-width: 768px) {
                    .features-grid, .steps-grid, .stats-bar { grid-template-columns: 1fr; }
                    .preview-content { grid-template-columns: 1fr; }
                    .preview-sidebar { display: none; }
                    .preview-stats { grid-template-columns: repeat(2, 1fr); }
                    .cta-section { flex-direction: column; text-align: center; padding: 2.5rem; }
                    .steps-grid::before { display: none; }
                    .footer-top { grid-template-columns: 1fr; gap: 2.5rem; padding: 4rem 5%; }
                    .footer-bottom { padding: 1.5rem 5%; }
                }
            `}</style>

            {/* NAVBAR */}
            <nav className="nav">
                <a href="/" className="nav-brand">
                    <div className="nav-brand-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                            <circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>
                        </svg>
                    </div>
                    <span className="nav-brand-text">Otobook</span>
                </a>
                <div className="nav-actions">
                    {canLogin && (
                        <>
                            {auth?.user ? (
                                <Link href={route('dashboard')} className="btn-cta">Dashboard</Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="btn-login" style={{ border: 'none', color: 'var(--text-secondary)' }}>Masuk</Link>
                                    <Link href={route('register.company')} className="btn-login">Daftar</Link>
                                </>
                            )}
                        </>
                    )}
                </div>
            </nav>

            {/* HERO */}
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        Sistem Manajemen Armada Modern
                    </div>
                    <h1>Kelola Armada Kendaraan Lebih Cerdas & Efisien</h1>
                    <p>
                        BeFleet membantu bisnis Anda memantau kondisi, status, dan biaya operasional armada kendaraan secara real-time dari satu dasbor terpusat.
                    </p>
                    
                    <div className="hero-stats-box">
                        <div className="hero-stat-item">
                            <div className="hero-stat-val">500+</div>
                            <div className="hero-stat-label">Kendaraan</div>
                        </div>
                        <div className="hero-stat-item">
                            <div className="hero-stat-val">98%</div>
                            <div className="hero-stat-label">Akurasi Data</div>
                        </div>
                        <div className="hero-stat-item">
                            <div className="hero-stat-val">24/7</div>
                            <div className="hero-stat-label">Pemantauan</div>
                        </div>
                    </div>

                    <div className="hero-cta-group">
                        <Link href={route('register.company')} className="btn-hero-primary">
                            Mulai Sekarang
                        </Link>
                        <a href="#features" className="btn-hero-secondary">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                            Lihat Demo Dasbor
                        </a>
                    </div>
                </div>

                <div className="hero-image-wrapper" style={{ perspective: '1000px' }}>
                    <div className="hero-preview" style={{ transform: 'rotateY(-8deg) rotateX(4deg) scale(0.95)', transformOrigin: 'center right', boxShadow: '0 25px 50px -12px rgba(0,184,148,0.25)' }}>
                        <div className="preview-bar">
                            <div className="preview-dot" style={{ background: '#ff5f56' }}></div>
                            <div className="preview-dot" style={{ background: '#ffbd2e' }}></div>
                            <div className="preview-dot" style={{ background: '#27c93f' }}></div>
                            <div style={{ marginLeft: 'auto', fontSize: '0.65rem', color: '#94a3b8', fontWeight: '700' }}>befleet.id</div>
                        </div>
                        <div className="preview-content">
                            <div className="preview-sidebar">
                                <div className="preview-sidebar-brand">
                                    <div className="preview-sidebar-logo">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" style={{ margin: 'auto', display: 'block', marginTop: '4px' }}>
                                            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                                            <circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>
                                        </svg>
                                    </div>
                                    <div className="preview-sidebar-name">BeFleet</div>
                                </div>
                                <div className="preview-nav-item active"><div className="preview-nav-dot"></div> Dashboard</div>
                                <div className="preview-nav-item"><div className="preview-nav-dot"></div> Kendaraan</div>
                                <div className="preview-nav-item"><div className="preview-nav-dot"></div> Log Pemakaian</div>
                                <div className="preview-nav-item"><div className="preview-nav-dot"></div> Servis Bengkel</div>
                            </div>
                            <div className="preview-main">
                                <div className="preview-main-header">Ringkasan Armada</div>
                                <div className="preview-stats">
                                    <div className="preview-stat">
                                        <div className="preview-stat-label">Total Armada</div>
                                        <div className="preview-stat-val">240</div>
                                    </div>
                                    <div className="preview-stat">
                                        <div className="preview-stat-label">Sedang Jalan</div>
                                        <div className="preview-stat-val green">185</div>
                                    </div>
                                    <div className="preview-stat">
                                        <div className="preview-stat-label">Di Bengkel</div>
                                        <div className="preview-stat-val orange">12</div>
                                    </div>
                                    <div className="preview-stat">
                                        <div className="preview-stat-label">Isu Dokumen</div>
                                        <div className="preview-stat-val red">3</div>
                                    </div>
                                </div>
                                <div className="preview-table">
                                    <div className="preview-table-head">
                                        <div className="preview-table-th">Kendaraan</div>
                                        <div className="preview-table-th">Pengemudi</div>
                                        <div className="preview-table-th">Tujuan</div>
                                        <div className="preview-table-th">Status</div>
                                    </div>
                                    <div className="preview-table-row">
                                        <div className="preview-table-td">Innova B 1234 CD</div>
                                        <div className="preview-table-td">Budi Santoso</div>
                                        <div className="preview-table-td">Kantor Cabang</div>
                                        <div className="preview-table-td"><span className="preview-badge green">Jalan</span></div>
                                    </div>
                                    <div className="preview-table-row">
                                        <div className="preview-table-td">Hilux D 5678 EF</div>
                                        <div className="preview-table-td">Andi Wijaya</div>
                                        <div className="preview-table-td">Site Project</div>
                                        <div className="preview-table-td"><span className="preview-badge yellow">Servis</span></div>
                                    </div>
                                    <div className="preview-table-row">
                                        <div className="preview-table-td">Avanza L 9012 GH</div>
                                        <div className="preview-table-td">Rudi Hermawan</div>
                                        <div className="preview-table-td">Bandara</div>
                                        <div className="preview-table-td"><span className="preview-badge red">KIR Mati</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="floating-badge">
                        <div className="floating-badge-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                        </div>
                        <div className="floating-badge-text">
                            <h4>Sistem Teruji</h4>
                            <p>Telah Dipercaya Nasional</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* STATS BAR MOVED TO HERO */}

            {/* FEATURES */}
            <section id="features" className="section">
                <div className="section-header">
                    <div className="section-eyebrow">Fitur Unggulan</div>
                    <h2 className="section-title">Semua yang Anda Butuhkan</h2>
                    <p className="section-sub">Dari manajemen aset kendaraan hingga laporan biaya operasional — semuanya terintegrasi dalam satu platform.</p>
                </div>
                <div className="features-grid">
                    {[
                        {
                            color: '#2563EB', bgColor: '#DBEAFE',
                            icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
                            title: 'Inventaris Kendaraan',
                            desc: 'Kelola data armada lengkap dengan galeri foto multi-sudut, spesifikasi teknis, dan status kendaraan secara real-time.'
                        },
                        {
                            color: '#059669', bgColor: '#D1FAE5',
                            icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
                            title: 'Log Pemakaian',
                            desc: 'Rekam setiap perjalanan — pencatatan check-out & check-in, tujuan, KM odometer, dan konsumsi BBM secara otomatis.'
                        },
                        {
                            color: '#9333EA', bgColor: '#F3E8FF',
                            icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
                            title: 'Jadwal Perawatan',
                            desc: 'Pantau jadwal servis berkala dan perbaikan kendaraan di bengkel agar armada selalu dalam kondisi prima dan terjadwal.'
                        },
                        {
                            color: '#EA580C', bgColor: '#FFEDD5',
                            icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
                            title: 'Dokumen & Legalitas',
                            desc: 'Kelola dokumen STNK, KIR, asuransi, dan SIM driver dengan pengingat otomatis sebelum masa berlaku habis.'
                        },
                        {
                            color: '#DB2777', bgColor: '#FCE7F3',
                            icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
                            title: 'Monitoring BBM & Biaya',
                            desc: 'Lacak konsumsi bahan bakar dan semua biaya operasional per kendaraan untuk analisis efisiensi dan pengendalian anggaran.'
                        },
                        {
                            color: '#0D9488', bgColor: '#CCFBF1',
                            icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
                            title: 'Manajemen Pengguna',
                            desc: 'Atur akses tim Anda berdasarkan peran (Admin, Pengemudi, Pengawas) dengan hak akses yang dapat dikustomisasi secara granular.'
                        },
                    ].map((item, i) => (
                        <div key={i} className="feature-card" style={{ '--card-color': item.color }}>
                            <div className="feature-icon" style={{ backgroundColor: item.bgColor, color: item.color }}>{item.icon}</div>
                            <div className="feature-title">{item.title}</div>
                            <p className="feature-desc">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="how-section">
                <div className="section-header">
                    <div className="section-eyebrow">Cara Kerja</div>
                    <h2 className="section-title">Mudah Digunakan</h2>
                    <p className="section-sub">Mulai kelola armada Anda hanya dalam tiga langkah sederhana.</p>
                </div>
                <div className="steps-grid">
                    {[
                        { num: '1', title: 'Daftarkan Kendaraan', desc: 'Input data kendaraan — dari plat nomor hingga foto galeri tampak depan, samping, dan belakang.' },
                        { num: '2', title: 'Rekam Aktivitas', desc: 'Catat setiap perjalanan, pengisian BBM, servis bengkel, dan perpanjangan dokumen secara berkala.' },
                        { num: '3', title: 'Analisis & Optimalkan', desc: 'Gunakan laporan dan statistik untuk mengambil keputusan berbasis data demi armada yang lebih efisien.' },
                    ].map((step, i) => (
                        <div key={i} className="step-card">
                            <div className="step-num">{step.num}</div>
                            <div className="step-title">{step.title}</div>
                            <p className="step-desc">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA SECTION */}
            <div className="cta-section">
                <div className="cta-left">
                    <h2>Siap Kelola Armada Lebih Baik?</h2>
                    <p>Bergabung sekarang atau hubungi kami langsung via WhatsApp untuk konsultasi gratis.</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start', flexShrink: 0 }}>
                    <Link href={route('register.company')} className="btn-cta-white">
                        Mulai Sekarang — Gratis
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </Link>
                    <a href="https://wa.me/6285224565890" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem', fontWeight: '700', transition: 'color 0.2s ease' }} onMouseEnter={e => e.currentTarget.style.color='#fff'} onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.85)'}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                        Chat WhatsApp: 0852-2456-5890
                    </a>
                </div>
            </div>

            {/* FOOTER */}
            <footer className="footer">
                <div className="footer-top">
                    <div className="footer-brand-col">
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                                    <circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>
                                </svg>
                            </div>
                            <span>BeFleet</span>
                        </div>
                        <p className="footer-desc">
                            Platform manajemen armada cerdas untuk memantau kondisi, status, dan efisiensi operasional bisnis Anda secara real-time.
                        </p>
                    </div>
                    
                    <div className="footer-links-col">
                        <h4>Produk</h4>
                        <a href="#features">Fitur Unggulan</a>
                        <a href="#">Cara Kerja</a>
                        <a href="#">Harga & Paket</a>
                        <a href="#">Keamanan Data</a>
                    </div>
                    
                    <div className="footer-links-col">
                        <h4>Perusahaan</h4>
                        <a href="#">Tentang Kami</a>
                        <a href="#">Karir</a>
                        <a href="#">Kebijakan Privasi</a>
                        <a href="#">Syarat & Ketentuan</a>
                    </div>
                    
                    <div className="footer-contact-col">
                        <h4>Hubungi Kami</h4>
                        <a href="mailto:halo@befleet.id">halo@befleet.id</a>
                        <a href="https://wa.me/6285224565890" target="_blank" rel="noopener noreferrer" className="footer-wa">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                            0852-2456-5890
                        </a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© {new Date().getFullYear()} BeFleet. Sistem Manajemen Armada.</span>
                </div>
            </footer>

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/6285224565890?text=Halo%2C%20saya%20tertarik%20dengan%20BeFleet%20untuk%20manajemen%20armada%20kendaraan."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                    position: 'fixed', bottom: '1.75rem', right: '1.75rem', zIndex: 999,
                    width: '58px', height: '58px', borderRadius: '50%',
                    background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 8px 25px rgba(37,211,102,0.5)', textDecoration: 'none',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                    animation: 'wa-pulse 2.5s ease infinite'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform='scale(1.12)'; e.currentTarget.style.boxShadow='0 12px 30px rgba(37,211,102,0.6)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.boxShadow='0 8px 25px rgba(37,211,102,0.5)'; }}
                title="Chat via WhatsApp"
            >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            </a>

            <style>{`
                @keyframes wa-pulse {
                    0%, 100% { box-shadow: 0 8px 25px rgba(37,211,102,0.5), 0 0 0 0 rgba(37,211,102,0.4); }
                    50% { box-shadow: 0 8px 25px rgba(37,211,102,0.5), 0 0 0 12px rgba(37,211,102,0); }
                }
            `}</style>
        </>
    );
}
