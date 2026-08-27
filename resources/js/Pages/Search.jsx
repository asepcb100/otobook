import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Search({ query, results }) {
    const [activeTab, setActiveTab] = useState('vehicles');

    const vehicles = results.vehicles || [];
    const documents = results.documents || [];

    const totalResults = vehicles.length + documents.length;

    return (
        <AuthenticatedLayout>
            <Head title={`Pencarian: ${query} — FleetMonitor`} />

            <div style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.5rem 0' }}>
                            Hasil Pencarian
                        </h1>
                        <p style={{ fontSize: '1rem', color: '#64748B', margin: 0 }}>
                            Menampilkan hasil untuk <strong>"{query}"</strong> ({totalResults} ditemukan)
                        </p>
                    </div>
                </div>

                <div style={{ background: '#FFF', borderRadius: '24px', border: '1px solid #E2E8F0', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                    {/* Tabs */}
                    <div style={{ display: 'flex', borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                        <button 
                            onClick={() => setActiveTab('vehicles')}
                            style={{ 
                                padding: '1.25rem 2rem', 
                                background: 'transparent', 
                                border: 'none',
                                borderBottom: activeTab === 'vehicles' ? '3px solid #BC4110' : '3px solid transparent',
                                color: activeTab === 'vehicles' ? '#BC4110' : '#64748B',
                                fontWeight: activeTab === 'vehicles' ? '800' : '600',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                            Kendaraan ({vehicles.length})
                        </button>
                        <button 
                            onClick={() => setActiveTab('documents')}
                            style={{ 
                                padding: '1.25rem 2rem', 
                                background: 'transparent', 
                                border: 'none',
                                borderBottom: activeTab === 'documents' ? '3px solid #BC4110' : '3px solid transparent',
                                color: activeTab === 'documents' ? '#BC4110' : '#64748B',
                                fontWeight: activeTab === 'documents' ? '800' : '600',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                            Dokumen ({documents.length})
                        </button>
                    </div>

                    <div style={{ padding: '2rem' }}>
                        {activeTab === 'vehicles' && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                                {vehicles.length > 0 ? vehicles.map((vehicle) => (
                                    <Link 
                                        key={vehicle.id} 
                                        href={route('vehicles.show', vehicle.id)}
                                        style={{ 
                                            display: 'block', 
                                            background: '#FFF', 
                                            border: '1px solid #E2E8F0', 
                                            borderRadius: '16px', 
                                            padding: '1.5rem', 
                                            textDecoration: 'none',
                                            transition: 'all 0.2s ease',
                                            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)';
                                            e.currentTarget.style.borderColor = '#BC4110';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.02)';
                                            e.currentTarget.style.borderColor = '#E2E8F0';
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F1F5F9', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1E293B' }}>{vehicle.plat_nomor}</div>
                                                <div style={{ fontSize: '0.85rem', color: '#64748B' }}>{vehicle.merk} {vehicle.tipe}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span style={{ 
                                                fontSize: '0.75rem', 
                                                fontWeight: '700', 
                                                padding: '0.25rem 0.75rem', 
                                                borderRadius: '50px',
                                                background: vehicle.status === 'Aktif' ? '#D1FAE5' : (vehicle.status === 'Dalam Perbaikan' ? '#FEF3C7' : '#FEE2E2'),
                                                color: vehicle.status === 'Aktif' ? '#059669' : (vehicle.status === 'Dalam Perbaikan' ? '#D97706' : '#DC2626')
                                            }}>
                                                {vehicle.status}
                                            </span>
                                        </div>
                                    </Link>
                                )) : (
                                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem', color: '#64748B' }}>
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#334155', margin: '0 0 0.5rem 0' }}>Kendaraan Tidak Ditemukan</h3>
                                        <p style={{ margin: 0 }}>Coba gunakan kata kunci lain (mis. plat nomor atau merk).</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'documents' && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                                {documents.length > 0 ? documents.map((doc) => {
                                    const isExpired = new Date(doc.tanggal_kedaluwarsa) < new Date();
                                    return (
                                        <Link 
                                            key={doc.id} 
                                            href={route('vehicle-documents.show', doc.id)}
                                            style={{ 
                                                display: 'block', 
                                                background: '#FFF', 
                                                border: '1px solid #E2E8F0', 
                                                borderRadius: '16px', 
                                                padding: '1.5rem', 
                                                textDecoration: 'none',
                                                transition: 'all 0.2s ease',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-2px)';
                                                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)';
                                                e.currentTarget.style.borderColor = '#BC4110';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.02)';
                                                e.currentTarget.style.borderColor = '#E2E8F0';
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: isExpired ? '#FEE2E2' : '#F1F5F9', color: isExpired ? '#DC2626' : '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                                </div>
                                                <div>
                                                    <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1E293B', marginBottom: '0.25rem' }}>{doc.nama_dokumen}</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.15rem' }}>No. {doc.nomor_dokumen || '-'}</div>
                                                    <div style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.75rem' }}>
                                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                                                        Plat: <span style={{ fontWeight: '700', color: '#64748B' }}>{doc.vehicle?.plat_nomor || '-'}</span>
                                                    </div>
                                                    
                                                    <span style={{ 
                                                        fontSize: '0.7rem', 
                                                        fontWeight: '700', 
                                                        padding: '0.25rem 0.75rem', 
                                                        borderRadius: '50px',
                                                        background: isExpired ? '#FEE2E2' : '#D1FAE5',
                                                        color: isExpired ? '#DC2626' : '#059669',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '0.25rem'
                                                    }}>
                                                        {isExpired ? (
                                                            <><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg> Kedaluwarsa</>
                                                        ) : (
                                                            <><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Aktif</>
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    );
                                }) : (
                                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem', color: '#64748B' }}>
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#334155', margin: '0 0 0.5rem 0' }}>Dokumen Tidak Ditemukan</h3>
                                        <p style={{ margin: 0 }}>Coba gunakan kata kunci lain (mis. nama dokumen STNK).</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
