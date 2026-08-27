import { Link, usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

const SidebarAccordion = ({ title, icon, children, defaultExpanded = false, isCollapsed = false, isActive = false }) => {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);
    
    // Auto collapse when sidebar is collapsed
    useEffect(() => {
        if (isCollapsed) setIsExpanded(false);
        else if (isActive) setIsExpanded(true);
    }, [isCollapsed, isActive]);

    return (
        <div className={`nav-accordion ${isExpanded ? 'expanded' : ''} ${isActive ? 'active-group' : ''}`}>
            <button 
                type="button"
                className={`nav-accordion-header ${isActive ? 'active' : ''}`}
                onClick={() => setIsExpanded(!isExpanded)}
                data-tooltip={title}
            >
                {icon}
                {!isCollapsed && <span className="nav-text" style={{ flex: 1, textAlign: 'left' }}>{title}</span>}
                {!isCollapsed && (
                    <svg className={`nav-accordion-chevron ${isExpanded ? 'rotate-90' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                )}
            </button>
            
            <div className="nav-accordion-body" style={{ display: isExpanded && !isCollapsed ? 'block' : 'none' }}>
                {children}
            </div>
        </div>
    );
};

export default function AuthenticatedLayout({ children }) {
    const user = usePage().props.auth.user;
    const [showingProfileDropdown, setShowingProfileDropdown] = useState(false);
    const [showingSidebarDropdown, setShowingSidebarDropdown] = useState(false);
    const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [searchQuery, setSearchQuery] = useState(new URLSearchParams(window.location.search).get('q') || '');
    const flash = usePage().props.flash || {};
    const notifications = usePage().props.auth.notifications || [];

    const userRole = user.role?.nama_role || '';
    const isSuperAdmin = userRole === 'Super Admin';
    const isAdmin = userRole === 'Admin';
    const isDriver = userRole === 'Staff/Driver';
    const isViewer = userRole === 'Viewer';

    // Periksa status perusahaan
    const isCompanyActive = isSuperAdmin || (user.company && user.company.status === 'Aktif');

    const showFleetMenu = (isSuperAdmin || isAdmin || isViewer) && isCompanyActive;
    const showOperationMenu = (isAdmin || isDriver || isViewer) && isCompanyActive;

    useEffect(() => {
        if (flash.success) {
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: flash.success,
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                customClass: {
                    popup: 'custom-toast-popup',
                    title: 'custom-toast-title'
                }
            });
        }
    }, [flash.success]);

    const handleLogout = (e) => {
        e.preventDefault();
        Swal.fire({
            title: 'Keluar dari Sesi?',
            text: 'Apakah Anda yakin ingin mengakhiri sesi ini?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: '<div style="display: flex; align-items: center; gap: 0.5rem;"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg> Ya, Keluar</div>',
            cancelButtonText: 'Batal',
            customClass: {
                popup: 'custom-swal-popup',
                title: 'custom-swal-title',
                htmlContainer: 'custom-swal-text',
                confirmButton: 'custom-swal-confirm',
                cancelButton: 'custom-swal-cancel',
                icon: 'custom-swal-icon',
                actions: 'custom-swal-actions'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('logout'), {}, {
                    onStart: () => setIsLoggingOut(true),
                    onFinish: () => setIsLoggingOut(false),
                });
            }
        });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.get(route('search.index'), { q: searchQuery }, { preserveState: true });
        }
    };

    const markNotificationAsRead = (id, url) => {
        router.get(route('notifications.read', id), {}, { preserveScroll: true });
    };

    const markAllNotificationsAsRead = () => {
        router.post(route('notifications.readAll'), {}, { preserveScroll: true });
        setShowNotificationDropdown(false);
    };

    return (
        <div className="layout-wrapper">
            {isLoggingOut && (
                <div className="loading-overlay">
                    <div className="spinner-container">
                        <svg className="spinner-svg" viewBox="0 0 50 50">
                            <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
                        </svg>
                        <p className="loading-text">Keluar dari sesi...</p>
                    </div>
                </div>
            )}
            {/* Sidebar Card (Detached) */}
            <aside className={`sidebar-card ${isSidebarCollapsed ? 'collapsed' : ''}`}>
                {/* Brand Header */}
                <div className="sidebar-brand">
                    <div className="brand-logo-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>
                    </div>
                    <span className="brand-text">Otobook</span>
                    <button className="sidebar-toggle-btn" onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}>
                        {isSidebarCollapsed ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        )}
                    </button>
                </div>

                {/* Sidebar Navigation - Adjusted to match MD spec modules */}
                <nav className="sidebar-nav-list">
                    <Link href={route('dashboard')} className={`nav-link-item ${route().current('dashboard') ? 'active' : ''}`} data-tooltip="Dashboard">
                        <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                        <span className="nav-text">Dashboard</span>
                    </Link>

                    {showOperationMenu && (
                        <SidebarAccordion 
                            title="Riwayat Aktifitas" 
                            icon={<svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>}
                            defaultExpanded={route().current('usage-logs.*') || route().current('fuel-logs.*') || route().current('service-records.*')}
                            isActive={route().current('usage-logs.*') || route().current('fuel-logs.*') || route().current('service-records.*')}
                            isCollapsed={isSidebarCollapsed}
                        >
                            <Link href={route('usage-logs.index')} className={`nav-sublink-item ${route().current('usage-logs.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Perjalanan
                            </Link>

                            <Link href={route('fuel-logs.index')} className={`nav-sublink-item ${route().current('fuel-logs.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Pengisian BBM
                            </Link>

                            <Link href={route('service-records.index')} className={`nav-sublink-item ${route().current('service-records.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Service
                            </Link>
                        </SidebarAccordion>
                    )}

                    {showOperationMenu && (
                        <SidebarAccordion 
                            title="Kepatuhan & Legal" 
                            icon={<svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>}
                            defaultExpanded={route().current('documents.*') || route().current('incidents.*')}
                            isActive={route().current('documents.*') || route().current('incidents.*')}
                            isCollapsed={isSidebarCollapsed}
                        >
                            <Link href={route('documents.index')} className={`nav-sublink-item ${route().current('documents.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Dokumen Legal
                            </Link>
                            <Link href={route('incidents.index')} className={`nav-sublink-item ${route().current('incidents.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Insiden & Klaim
                            </Link>
                        </SidebarAccordion>
                    )}

                    {showFleetMenu && (
                        <SidebarAccordion 
                            title="Master Data" 
                            icon={<svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>}
                            defaultExpanded={route().current('vehicles.*') || route().current('fuel-types.*') || route().current('workshops.*')}
                            isActive={route().current('vehicles.*') || route().current('fuel-types.*') || route().current('workshops.*')}
                            isCollapsed={isSidebarCollapsed}
                        >
                            <Link href={route('vehicles.index')} className={`nav-sublink-item ${route().current('vehicles.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Kendaraan
                            </Link>

                            <Link href={route('fuel-types.index')} className={`nav-sublink-item ${route().current('fuel-types.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> BBM
                            </Link>

                            <Link href={route('workshops.index')} className={`nav-sublink-item ${route().current('workshops.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Bengkel
                            </Link>
                        </SidebarAccordion>
                    )}

                    {/* Manajemen Akses section */}
                    {(isSuperAdmin || isAdmin) && (
                        <SidebarAccordion 
                            title="Manajemen Akses" 
                            icon={<svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>}
                            defaultExpanded={route().current('users.*') || route().current('company.*') || route().current('profile.edit')}
                            isActive={route().current('users.*') || route().current('company.*') || route().current('profile.edit')}
                            isCollapsed={isSidebarCollapsed}
                        >
                            <Link href={route('users.index')} className={`nav-sublink-item ${route().current('users.*') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Pengguna
                            </Link>
                            
                            <Link href={isSuperAdmin ? route('company.show') : route('profile.edit')} className={`nav-sublink-item ${route().current('company.*') || route().current('profile.edit') ? 'active' : ''}`}>
                                <span className="sublink-dot"></span> Pengaturan
                            </Link>
                        </SidebarAccordion>
                    )}

                    {/* Help Center Menu */}
                    <Link href={route('help')} className={`nav-link-item ${route().current('help') ? 'active' : ''}`} data-tooltip="Pusat Bantuan">
                        <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                        <span className="nav-text">Pusat Bantuan</span>
                    </Link>
                </nav>

                {/* Profile Section Bottom / Plan Card with New UI Style */}
                <div className="sidebar-profile-bottom-wrapper" style={{ marginTop: 'auto', paddingTop: '1.5rem', paddingBottom: '0.5rem', position: 'relative' }}>
                    
                    {/* Overlapping Top Icon */}
                    <div style={{
                        position: 'absolute',
                        top: '0.5rem',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '32px',
                        height: '32px',
                        background: '#FFF',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid #1E293B', // dark border like image
                        color: '#1E293B',
                        zIndex: 10
                    }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </div>

                    <div 
                        className="sidebar-plan-card" 
                        style={{ 
                            background: '#FFEDD5', // Matches 'Akun Perusahaan' card in Dashboard
                            borderRadius: '16px', 
                            padding: isSidebarCollapsed ? '2rem 1rem 1rem' : '2.5rem 1rem 1rem 1rem', 
                            display: 'flex', 
                            flexDirection: 'column',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
                            minHeight: '130px'
                        }}
                    >
                        {/* White Blob Background */}
                        <div style={{
                            position: 'absolute',
                            bottom: '-40px',
                            left: '-30px',
                            width: '150px',
                            height: '140px',
                            background: '#FFF',
                            borderRadius: '50%',
                            zIndex: 1
                        }}></div>

                        {/* Abstract Decorative SVG */}
                        <svg style={{ position: 'absolute', left: '10px', top: '15px', zIndex: 1, opacity: 0.6 }} width="80" height="60" viewBox="0 0 80 60" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M10,40 L45,15 A 6,6 0 0,1 53,23 L18,48" />
                            <path d="M25,55 L60,30 A 6,6 0 0,1 68,38 L33,63" />
                        </svg>

                        {/* Abstract bars on right */}
                        <div style={{
                            position: 'absolute',
                            right: '12px',
                            top: '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-end',
                            gap: '6px',
                            zIndex: 1,
                            opacity: 0.25
                        }}>
                            <div style={{ width: '25px', height: '2px', background: '#1E293B', borderRadius: '2px' }}></div>
                            <div style={{ width: '20px', height: '2px', background: '#1E293B', borderRadius: '2px' }}></div>
                            <div style={{ width: '20px', height: '6px', background: '#1E293B', borderRadius: '4px' }}></div>
                            <div style={{ width: '20px', height: '6px', background: '#1E293B', borderRadius: '4px' }}></div>
                            <div style={{ width: '20px', height: '12px', background: '#1E293B', borderRadius: '4px' }}></div>
                        </div>

                        {/* Content */}
                        <div style={{ position: 'relative', zIndex: 2, marginTop: 'auto' }}>
                            {isSidebarCollapsed ? (
                                <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#1E293B', textAlign: 'center' }}>
                                    {(user.company?.nama_perusahaan || 'A').charAt(0).toUpperCase()}
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                                    <span style={{ fontSize: '0.85rem', fontWeight: '900', color: '#1E293B', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {user.company?.nama_perusahaan || 'Administrator'}
                                    </span>
                                    <span style={{ fontSize: '0.65rem', fontWeight: '600', color: '#475569', lineHeight: '1.2' }}>
                                        Paket Premium (Pro)
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area (Detached Card) */}
            <main className="main-content-card" style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Top Navbar */}
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid #E2E8F0', zIndex: 10, background: 'transparent' }}>
                    {/* Left side: Search Input */}
                    <form onSubmit={handleSearch} style={{ position: 'relative' }}>
                        <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        <input 
                            type="text" 
                            placeholder="Cari kendaraan atau dokumen..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '50px', border: '1px solid #E2E8F0', background: '#FFF', fontSize: '0.85rem', width: '280px', color: '#1E293B', outline: 'none', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }} 
                        />
                    </form>

                    {/* Right side: Bell & Profile */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                        
                        {/* Notification Bell */}
                        <div style={{ position: 'relative' }}>
                            <button onClick={() => setShowNotificationDropdown(!showNotificationDropdown)} style={{ background: '#FFF', border: '1px solid #E2E8F0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '50%', color: '#64748B', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                                {/* Badge */}
                                {notifications.length > 0 && (
                                    <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#EF4444', color: '#FFF', fontSize: '0.65rem', fontWeight: '800', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #FFF' }}>{notifications.length}</span>
                                )}
                            </button>
                            
                            {/* Dropdown Notifikasi */}
                            {showNotificationDropdown && (
                                <div style={{ position: 'absolute', top: '50px', right: '0', background: '#FFF', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', width: '320px', border: '1px solid #E2E8F0', overflow: 'hidden', zIndex: 100 }}>
                                    <div style={{ padding: '1rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '800', color: '#1E293B' }}>Notifikasi</h4>
                                        {notifications.length > 0 && (
                                            <button onClick={markAllNotificationsAsRead} style={{ background: 'none', border: 'none', fontSize: '0.75rem', color: '#3B82F6', fontWeight: '700', cursor: 'pointer', padding: 0 }}>Tandai semua dibaca</button>
                                        )}
                                    </div>
                                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                        {notifications.length > 0 ? notifications.map((notif) => {
                                            const bgColors = {
                                                red: '#FEF2F2',
                                                orange: '#FFF7ED',
                                                green: '#F0FDF4',
                                                blue: '#EFF6FF'
                                            };
                                            const dotColors = {
                                                red: '#EF4444',
                                                orange: '#F97316',
                                                green: '#10B981',
                                                blue: '#3B82F6'
                                            };
                                            const color = notif.data.color || 'blue';
                                            
                                            return (
                                                <div 
                                                    key={notif.id} 
                                                    onClick={() => markNotificationAsRead(notif.id, notif.data.url)}
                                                    style={{ padding: '1rem', borderBottom: '1px solid #F1F5F9', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', background: bgColors[color], cursor: 'pointer', transition: 'background 0.2s' }}
                                                >
                                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: dotColors[color], marginTop: '6px', flexShrink: 0 }}></div>
                                                    <div>
                                                        <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#1E293B' }}>{notif.data.title}</div>
                                                        <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.25rem' }}>{notif.data.message}</div>
                                                        <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginTop: '0.4rem', fontWeight: '600' }}>{new Date(notif.created_at).toLocaleString('id-ID')}</div>
                                                    </div>
                                                </div>
                                            );
                                        }) : (
                                            <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8', fontSize: '0.8rem' }}>Belum ada notifikasi baru.</div>
                                        )}
                                    </div>
                                    {notifications.length > 0 && (
                                        <div style={{ padding: '0.75rem', textAlign: 'center', background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
                                            <span style={{ color: '#475569', fontSize: '0.75rem', fontWeight: '700' }}>Menampilkan {notifications.length} terbaru</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Profile with Dropdown */}
                        <div style={{ position: 'relative' }}>
                            <button 
                                onClick={() => setShowingProfileDropdown(!showingProfileDropdown)} 
                                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'transparent', border: 'none', padding: '0', cursor: 'pointer', outline: 'none' }}
                            >
                                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--button-bg)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', overflow: 'hidden' }}>
                                    {user.image_avatar ? (
                                        <img src={`/storage/${user.image_avatar}`} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        user.name.substring(0, 2).toUpperCase()
                                    )}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#0F172A', lineHeight: '1.2' }}>{user.name}</span>
                                    <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{user.company?.nama_perusahaan || 'Administrator'}</span>
                                </div>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '0.25rem' }}><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </button>

                            {/* Dropdown Profil */}
                            {showingProfileDropdown && (
                                <div style={{ position: 'absolute', top: '50px', right: '0', background: '#FFF', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)', width: '280px', border: '1px solid #E2E8F0', overflow: 'hidden', zIndex: 100 }}>
                                    
                                    {/* Dropdown Header */}
                                    <div style={{ padding: '1.25rem 1.25rem 1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}>
                                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--button-bg)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', overflow: 'hidden', flexShrink: 0 }}>
                                            {user.image_avatar ? (
                                                <img src={`/storage/${user.image_avatar}`} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            ) : (
                                                user.name.substring(0, 2).toUpperCase()
                                            )}
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                                            <span style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</span>
                                            <span style={{ fontSize: '0.75rem', color: '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</span>
                                        </div>
                                        {/* Online Indicator */}
                                        <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }}></div>
                                    </div>

                                    <div style={{ height: '1px', background: '#F1F5F9' }}></div>

                                    {/* Menu Group 1 */}
                                    <div style={{ padding: '0.5rem' }}>
                                        <Link href={route('profile.edit')} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.65rem 1rem', color: '#475569', textDecoration: 'none', fontSize: '0.8rem', fontWeight: '700', borderRadius: '8px' }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                            Profil Saya
                                        </Link>
                                    </div>

                                    <div style={{ height: '1px', background: '#F1F5F9' }}></div>

                                    {/* Menu Group 2 */}
                                    <div style={{ padding: '0.5rem' }}>
                                        {(isSuperAdmin || isAdmin) && (
                                            <Link href={isSuperAdmin ? route('company.show') : route('profile.edit')} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.65rem 1rem', color: '#475569', textDecoration: 'none', fontSize: '0.8rem', fontWeight: '700', borderRadius: '8px' }}>
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                                Pengaturan Perusahaan
                                            </Link>
                                        )}
                                        <Link href={route('help')} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.65rem 1rem', color: '#475569', textDecoration: 'none', fontSize: '0.8rem', fontWeight: '700', borderRadius: '8px' }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                                            Pusat Bantuan
                                        </Link>
                                    </div>

                                    <div style={{ height: '1px', background: '#F1F5F9' }}></div>

                                    {/* Sign Out */}
                                    <div style={{ padding: '0.5rem' }}>
                                        <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.65rem 1rem', color: '#475569', textDecoration: 'none', fontSize: '0.8rem', fontWeight: '700', borderRadius: '8px', width: '100%', textAlign: 'left', border: 'none', background: 'transparent', cursor: 'pointer' }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                                            Keluar
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Dashboard Scrollable Body */}
                <div className="content-scroll-body">
                    {children}
                </div>
            </main>
        </div>
    );
}
