import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Swal from 'sweetalert2';

const JENIS_OPTIONS = ['STNK', 'KIR', 'Asuransi Kendaraan', 'BPKB', 'SIM Pengemudi', 'Kartu Uji', 'Lainnya'];

const StatusBadge = ({ status, sisaHari }) => {
    const cfg = {
        active:  { label: 'Aktif',           bg: '#e8f8f5', color: '#00896e' },
        warning: { label: 'Segera Expired',   bg: '#fef3c7', color: '#92400e' },
        expired: { label: 'Kedaluwarsa',      bg: '#fef2f2', color: '#b91c1c' },
    };
    const { label, bg, color } = cfg[status] || cfg.active;
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 10px', borderRadius: '50px', fontSize: '0.72rem', fontWeight: 800, background: bg, color }}>
            {label}
            {status === 'warning' && sisaHari >= 0 && <span style={{ opacity: 0.75 }}>({sisaHari}h)</span>}
        </span>
    );
};

export default function Show({ vehicle }) {
    const { auth } = usePage().props;
    const isSuperAdmin = auth.user?.role?.nama_role === 'Super Admin';

    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const hasImages = vehicle.images && vehicle.images.length > 0;
    const activeImage = hasImages ? vehicle.images[activeImageIndex] : null;
    const documents = vehicle.documents || [];

    // --- Document modal state ---
    const [showDocModal, setShowDocModal] = useState(false);
    const [editingDoc, setEditingDoc]     = useState(null);
    const [docPhotos, setDocPhotos]       = useState([]);
    const [removeImageIds, setRemoveImageIds] = useState([]);
    const [utamaId, setUtamaId]           = useState(null);
    const [activeDocImg, setActiveDocImg] = useState({});

    const { data: docData, setData: setDocData, processing: docProcessing, reset: resetDoc, clearErrors: clearDocErrors } = useForm({
        jenis: '', nomor: '', tanggal_terbit: '', tanggal_expired: '', catatan: '',
    });

    const openAddDoc = () => {
        setEditingDoc(null);
        resetDoc();
        setDocPhotos([]);
        setRemoveImageIds([]);
        setUtamaId(null);
        setShowDocModal(true);
    };

    const openEditDoc = (doc) => {
        setEditingDoc(doc);
        setDocData({ jenis: doc.jenis, nomor: doc.nomor || '', tanggal_terbit: doc.tanggal_terbit?.split('T')[0] || '', tanggal_expired: doc.tanggal_expired?.split('T')[0] || '', catatan: doc.catatan || '' });
        setDocPhotos([]);
        setRemoveImageIds([]);
        setUtamaId(doc.images?.find(i => i.is_utama)?.id || doc.images?.[0]?.id || null);
        setShowDocModal(true);
    };

    const submitDoc = (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.entries(docData).forEach(([k, v]) => { if (v) formData.append(k, v); });
        docPhotos.forEach((f, i) => { if (f.file) formData.append(`fotos[${i}]`, f.file); });
        if (editingDoc) {
            removeImageIds.forEach(id => formData.append('remove_image_ids[]', id));
            if (utamaId) formData.append('utama_id', utamaId);
            formData.append('_method', 'PUT');
            router.post(route('vehicles.documents.update', { vehicle: vehicle.id, document: editingDoc.id }), formData, {
                forceFormData: true, onSuccess: () => setShowDocModal(false),
            });
        } else {
            if (utamaId !== null) formData.append('is_utama_index', utamaId);
            router.post(route('vehicles.documents.store', vehicle.id), formData, {
                forceFormData: true, onSuccess: () => setShowDocModal(false),
            });
        }
    };

    const deleteDoc = (doc) => {
        Swal.fire({
            title: 'Hapus Dokumen?', text: `Dokumen "${doc.jenis}" akan dihapus permanen.`,
            icon: 'warning', showCancelButton: true, confirmButtonText: 'Ya, Hapus', cancelButtonText: 'Batal',
            customClass: { popup: 'custom-swal-popup', title: 'custom-swal-title', htmlContainer: 'custom-swal-text', confirmButton: 'custom-swal-confirm', cancelButton: 'custom-swal-cancel', actions: 'custom-swal-actions' },
            buttonsStyling: false,
        }).then(r => {
            if (r.isConfirmed) router.delete(route('vehicles.documents.destroy', { vehicle: vehicle.id, document: doc.id }));
        });
    };

    const addDocPhoto = (e) => {
        const files = Array.from(e.target.files);
        const newPhotos = files.map(file => ({ file, preview: URL.createObjectURL(file), id: 'new_' + Math.random() }));
        setDocPhotos(prev => [...prev, ...newPhotos]);
        if (!utamaId && newPhotos.length) setUtamaId(newPhotos[0].id);
    };

    const removeNewDocPhoto = (id) => {
        setDocPhotos(prev => prev.filter(p => p.id !== id));
        if (utamaId === id) setUtamaId(docPhotos.find(p => p.id !== id)?.id || null);
    };

    const removeExistingDocImage = (imgId) => {
        setRemoveImageIds(prev => [...prev, imgId]);
        if (utamaId === imgId) {
            const remaining = editingDoc.images.filter(i => ![...removeImageIds, imgId].includes(i.id));
            setUtamaId(remaining[0]?.id || null);
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Detail Kendaraan ${vehicle.plat_nomor} — FleetMonitor`} />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div className="panel-header-row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)' }}>Detail Kendaraan</h2>
                            <p className="banner-subtext" style={{ marginTop: '0.25rem' }}>Informasi lengkap mengenai spesifikasi dan galeri foto kendaraan armada.</p>
                        </div>
                        <div className="header-action-links" style={{ display: 'flex', gap: '0.75rem' }}>
                            <Link href={route('vehicles.index')} style={{ background: '#F3F4F6', color: 'var(--text-primary)', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Kembali
                            </Link>
                            {!isSuperAdmin && (
                                <Link href={route('vehicles.edit', vehicle.id)} style={{ background: 'var(--button-bg)', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                    Edit Kendaraan
                                </Link>
                            )}
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '2rem', width: '100%', alignItems: 'start' }}>
                        
                        {/* Gallery Card Left */}
                        <div className="assignments-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            
                            {/* Main Active Image View */}
                            <div style={{ width: '100%', position: 'relative', marginBottom: '1rem' }}>
                                {activeImage ? (
                                    <div style={{ width: '100%', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', aspectRatio: '4/3', position: 'relative', background: '#000' }}>
                                        <img src={`/storage/${activeImage.path}`} alt={vehicle.merk} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                ) : (
                                    <div style={{ width: '100%', borderRadius: '16px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--border)', aspectRatio: '4/3', color: '#9CA3AF' }}>
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                    </div>
                                )}
                            </div>

                            {/* Thumbnail list */}
                            {hasImages && vehicle.images.length > 1 && (
                                <div style={{ display: 'flex', gap: '0.5rem', width: '100%', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                                    {vehicle.images.map((img, index) => {
                                        const isActive = index === activeImageIndex;
                                        return (
                                            <button 
                                                key={img.id}
                                                onClick={() => setActiveImageIndex(index)}
                                                style={{ 
                                                    width: '60px', 
                                                    height: '45px', 
                                                    borderRadius: '8px', 
                                                    overflow: 'hidden', 
                                                    border: `2px solid ${isActive ? 'var(--button-bg)' : 'transparent'}`,
                                                    opacity: isActive ? 1 : 0.6,
                                                    cursor: 'pointer',
                                                    padding: 0,
                                                    background: '#FFF',
                                                    flexShrink: 0,
                                                    transition: 'all 0.2s ease'
                                                }}
                                            >
                                                <img src={`/storage/${img.path}`} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* Details Card Right */}
                        <div className="assignments-panel" style={{ padding: '2.5rem 3rem' }}>
                            
                            {/* Brand & Model on Top */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Armada Kendaraan</span>
                                <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0.25rem 0 0.5rem 0' }}>
                                    {vehicle.merk} {vehicle.model}
                                </h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    {/* License Plate */}
                                    <div style={{ 
                                        display: 'inline-block', 
                                        background: '#111827', 
                                        color: '#FFF', 
                                        padding: '0.35rem 0.8rem', 
                                        borderRadius: '8px', 
                                        fontSize: '0.9rem', 
                                        fontWeight: '800',
                                        letterSpacing: '1.5px'
                                    }}>
                                        {vehicle.plat_nomor}
                                    </div>
                                    <span style={{ 
                                        background: vehicle.status === 'Tersedia' ? '#E8F8F5' : (vehicle.status === 'Digunakan' ? '#FEF3C7' : '#FEF2F2'), 
                                        color: vehicle.status === 'Tersedia' ? 'var(--button-bg)' : (vehicle.status === 'Digunakan' ? '#D97706' : '#DC2626'), 
                                        padding: '0.35rem 1rem', 
                                        borderRadius: '50px', 
                                        fontSize: '0.8rem', 
                                        fontWeight: '800' 
                                    }}>
                                        {vehicle.status}
                                    </span>
                                </div>
                            </div>

                            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', marginBottom: '1.5rem' }} />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--button-bg)" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                    Spesifikasi Kendaraan
                                </h4>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                                    <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}>
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Tipe / Kategori</label>
                                        <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            {/* Tag Icon SVG */}
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--button-bg)" strokeWidth="2.5"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
                                            {vehicle.jenis}
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                                    <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}>
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Tahun Pembuatan</label>
                                        <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: '600' }}>Tahun {vehicle.tahun}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                                    <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#E0F2FE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0369A1' }}>
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Warna Kendaraan</label>
                                        <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: '600' }}>{vehicle.warna || 'Tidak ada data'}</div>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280', flexShrink: 0 }}>
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Catatan Khusus</label>
                                    <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.6', background: '#F9FAFB', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                        {vehicle.catatan ? vehicle.catatan : <span style={{ color: '#9CA3AF', fontStyle: 'italic' }}>Tidak ada catatan khusus.</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>

                {/* ========== SECTION: Dokumen Legalitas ========== */}
                <div id="documents" className="assignments-panel" style={{ padding: '1.5rem', marginTop: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#e8f8f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00B894" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <div>
                                <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Dokumen Legalitas</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{documents.length} dokumen tersimpan</div>
                            </div>
                        </div>
                        {!isSuperAdmin && (
                            <button onClick={openAddDoc} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1.1rem', background: 'var(--button-bg)', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '0.82rem', fontWeight: 800, cursor: 'pointer' }}>
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                Tambah Dokumen
                            </button>
                        )}
                    </div>

                    {documents.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-secondary)' }}>
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ margin: '0 auto 0.75rem', display: 'block', opacity: 0.3 }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>Belum ada dokumen legalitas.</p>
                            <p style={{ fontSize: '0.8rem', marginTop: '0.3rem' }}>Klik "Tambah Dokumen" untuk menambahkan STNK, KIR, Asuransi, dll.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {documents.map(doc => {
                                const cover = doc.images?.find(i => i.is_utama) || doc.images?.[0];
                                const coverSrc = cover ? `/storage/${cover.path}` : null;
                                const activeIdx = activeDocImg[doc.id] ?? 0;
                                const expiredDate = new Date(doc.tanggal_expired).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
                                return (
                                    <div key={doc.id} style={{ border: '1px solid var(--border)', borderRadius: '14px', padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', background: '#FAFAFA' }}>
                                        {/* Doc Cover */}
                                        <div style={{ width: '72px', height: '72px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border)', background: '#F3F4F6', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            {coverSrc
                                                ? <img src={coverSrc} alt={doc.jenis} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onClick={() => setActiveDocImg(p => ({ ...p, [doc.id]: 0 }))} />
                                                : <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                                            }
                                        </div>
                                        {/* Doc Info */}
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                                                <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>{doc.jenis}</span>
                                                <StatusBadge status={doc.status} sisaHari={doc.sisa_hari} />
                                            </div>
                                            {doc.nomor && <div style={{ fontSize: '0.78rem', fontFamily: 'monospace', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>No. {doc.nomor}</div>}
                                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                                                Expired: <span style={{ color: doc.status === 'expired' ? '#b91c1c' : doc.status === 'warning' ? '#92400e' : 'var(--text-primary)', fontWeight: 800 }}>{expiredDate}</span>
                                            </div>
                                            {doc.images?.length > 1 && (
                                                <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                                                    {doc.images.map((img, idx) => (
                                                        <img key={img.id} src={`/storage/${img.path}`} alt={idx}
                                                            style={{ width: '36px', height: '36px', borderRadius: '6px', objectFit: 'cover', border: `2px solid ${idx === (activeDocImg[doc.id] ?? 0) ? 'var(--button-bg)' : 'var(--border)'}`, cursor: 'pointer' }}
                                                            onClick={() => setActiveDocImg(p => ({ ...p, [doc.id]: idx }))}
                                                        />
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        {/* Actions */}
                                        {!isSuperAdmin && (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                                <button onClick={() => openEditDoc(doc)} style={{ padding: '0.35rem 0.85rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 800, border: 'none', cursor: 'pointer', background: '#f0f9ff', color: '#0369a1' }}>
                                                    Edit
                                                </button>
                                                <button onClick={() => deleteDoc(doc)} style={{ padding: '0.35rem 0.85rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 800, border: 'none', cursor: 'pointer', background: '#fef2f2', color: '#b91c1c' }}>
                                                    Hapus
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* ========== MODAL: Tambah / Edit Dokumen ========== */}
            {showDocModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={() => setShowDocModal(false)}>
                    <div style={{ background: '#fff', borderRadius: '20px', padding: '2rem', width: '100%', maxWidth: '560px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--text-primary)' }}>{editingDoc ? 'Edit Dokumen' : 'Tambah Dokumen'}</h3>
                            <button onClick={() => setShowDocModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            </button>
                        </div>

                        <form onSubmit={submitDoc} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {/* Jenis */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Jenis Dokumen *</label>
                                <select value={docData.jenis} onChange={e => setDocData('jenis', e.target.value)} required
                                    style={{ width: '100%', padding: '0.6rem 1rem', border: '1.5px solid var(--border)', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, outline: 'none', background: '#fff' }}>
                                    <option value="">Pilih jenis dokumen...</option>
                                    {JENIS_OPTIONS.map(j => <option key={j} value={j}>{j}</option>)}
                                </select>
                            </div>
                            {/* Nomor */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Nomor Dokumen</label>
                                <input type="text" value={docData.nomor} onChange={e => setDocData('nomor', e.target.value)} placeholder="Contoh: B 1234 XYZ"
                                    style={{ width: '100%', padding: '0.6rem 1rem', border: '1.5px solid var(--border)', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, outline: 'none' }} />
                            </div>
                            {/* Tanggal */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Tgl Terbit</label>
                                    <input type="date" value={docData.tanggal_terbit} onChange={e => setDocData('tanggal_terbit', e.target.value)}
                                        style={{ width: '100%', padding: '0.6rem 1rem', border: '1.5px solid var(--border)', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, outline: 'none' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Tgl Expired *</label>
                                    <input type="date" value={docData.tanggal_expired} onChange={e => setDocData('tanggal_expired', e.target.value)} required
                                        style={{ width: '100%', padding: '0.6rem 1rem', border: '1.5px solid var(--border)', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, outline: 'none' }} />
                                </div>
                            </div>
                            {/* Catatan */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Catatan</label>
                                <textarea value={docData.catatan} onChange={e => setDocData('catatan', e.target.value)} rows={2} placeholder="Catatan tambahan (opsional)"
                                    style={{ width: '100%', padding: '0.6rem 1rem', border: '1.5px solid var(--border)', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, outline: 'none', resize: 'vertical' }} />
                            </div>

                            {/* Foto Dokumen */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Foto Dokumen</label>

                                {/* Existing images (edit mode) */}
                                {editingDoc && editingDoc.images?.filter(i => !removeImageIds.includes(i.id)).map(img => (
                                    <div key={img.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', background: '#f8fafc', borderRadius: '10px', padding: '0.5rem' }}>
                                        <img src={`/storage/${img.path}`} alt="" style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border)' }} />
                                        <div style={{ flex: 1, fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Foto lama</div>
                                        <button type="button" onClick={() => setUtamaId(img.id)}
                                            style={{ padding: '3px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800, border: 'none', cursor: 'pointer', background: utamaId === img.id ? 'var(--button-bg)' : '#e5e7eb', color: utamaId === img.id ? '#fff' : 'var(--text-primary)' }}>
                                            {utamaId === img.id ? '★ Utama' : 'Set Utama'}
                                        </button>
                                        <button type="button" onClick={() => removeExistingDocImage(img.id)}
                                            style={{ background: '#fef2f2', color: '#b91c1c', border: 'none', borderRadius: '6px', padding: '3px 8px', cursor: 'pointer', fontWeight: 800, fontSize: '0.72rem' }}>Hapus</button>
                                    </div>
                                ))}

                                {/* New photo previews */}
                                {docPhotos.map((p, i) => (
                                    <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', background: '#f8fafc', borderRadius: '10px', padding: '0.5rem' }}>
                                        <img src={p.preview} alt="" style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border)' }} />
                                        <div style={{ flex: 1, fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.file.name}</div>
                                        <button type="button" onClick={() => setUtamaId(p.id)}
                                            style={{ padding: '3px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800, border: 'none', cursor: 'pointer', background: utamaId === p.id ? 'var(--button-bg)' : '#e5e7eb', color: utamaId === p.id ? '#fff' : 'var(--text-primary)' }}>
                                            {utamaId === p.id ? '★ Utama' : 'Set Utama'}
                                        </button>
                                        <button type="button" onClick={() => removeNewDocPhoto(p.id)}
                                            style={{ background: '#fef2f2', color: '#b91c1c', border: 'none', borderRadius: '6px', padding: '3px 8px', cursor: 'pointer', fontWeight: 800, fontSize: '0.72rem' }}>Hapus</button>
                                    </div>
                                ))}

                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', border: '1.5px dashed var(--border)', borderRadius: '10px', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 700 }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                                    Tambah Foto Dokumen
                                    <input type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={addDocPhoto} />
                                </label>
                            </div>

                            {/* Submit */}
                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                <button type="button" onClick={() => setShowDocModal(false)}
                                    style={{ padding: '0.6rem 1.5rem', borderRadius: '10px', border: '1.5px solid var(--border)', background: '#fff', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer' }}>Batal</button>
                                <button type="submit" disabled={docProcessing}
                                    style={{ padding: '0.6rem 1.5rem', borderRadius: '10px', border: 'none', background: 'var(--button-bg)', color: '#fff', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer', opacity: docProcessing ? 0.6 : 1 }}>
                                    {docProcessing ? 'Menyimpan...' : editingDoc ? 'Simpan Perubahan' : 'Tambah Dokumen'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
