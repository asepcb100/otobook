import { useState, useEffect } from 'react';

export default function GuestLayout({ children }) {
    const testimonials = [
        {
            text: "Pengalaman luar biasa! Aplikasi ini membuat pelacakan dan manajemen armada kendaraan menjadi sangat mudah. Laporan real-time dan notifikasi jadwal servisnya sangat membantu operasional harian kami. Sangat direkomendasikan!",
            author: "Budi Santoso",
            role: "Manajer Operasional"
        },
        {
            text: "Sangat membantu dalam mengontrol konsumsi bahan bakar (BBM) dan efisiensi biaya perjalanan operasional. Return on Investment sangat terasa sejak bulan pertama menggunakan FleetMonitor.",
            author: "Ani Wijaya",
            role: "Direktur Keuangan"
        },
        {
            text: "Aplikasi ini mempermudah pencatatan kilometer kendaraan secara akurat dan transparan. Driver juga merasa terbantu dengan pengingat jadwal servis rutin yang otomatis.",
            author: "Hendra",
            role: "Koordinator Driver"
        },
        {
            text: "Manajemen dokumen kendaraan seperti STNK dan KIR kini lebih tertata rapi. Kami tidak pernah lagi melewatkan batas waktu perpanjangan dokumen berkat pengingat otomatis.",
            author: "Rina Lestari",
            role: "Supervisor Logistik"
        },
        {
            text: "Sistem monitoring kendaraan terbaik yang pernah kami gunakan. Dasbor analisis laporannya sangat detail dan mempermudah pengambilan keputusan bisnis secara cepat.",
            author: "Yusuf Pratama",
            role: "Pemilik Usaha"
        }
    ];

    const [currentTesti, setCurrentTesti] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTesti((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [testimonials.length]);

    return (
        <div className="login-page">
            <div className="login-card">
                {/* Left Panel - Form */}
                <div className="login-left-panel">
                    {children}
                </div>

                {/* Right Panel - Testimonial Slider */}
                <div className="login-right-panel">
                    <div className="quote-container">
                        <span className="quote-icon">“</span>
                        <div className="testi-slider-wrapper">
                            {testimonials.map((testi, index) => (
                                <div 
                                    key={index} 
                                    className={`testi-slide ${index === currentTesti ? 'active' : ''}`}
                                >
                                    <p className="quote-text">{testi.text}</p>
                                    <div className="quote-author">
                                        <div className="author-avatar">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                                <circle cx="12" cy="7" r="4"></circle>
                                            </svg>
                                        </div>
                                        <div className="author-info">
                                            <strong>{testi.author}</strong>
                                            <span>{testi.role}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <span className="quote-icon-end">”</span>
                    </div>

                    {/* Slider indicators */}
                    <div className="testi-dots">
                        {testimonials.map((_, index) => (
                            <button 
                                key={index} 
                                className={`testi-dot ${index === currentTesti ? 'active' : ''}`}
                                onClick={() => setCurrentTesti(index)}
                                type="button"
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
