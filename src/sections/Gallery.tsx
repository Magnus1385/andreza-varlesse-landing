import { motion } from 'framer-motion';

// Note: In a real scenario, proper before/after component with a slider is ideal. 
// For this portfolio, we will use a "Reveal" card style or side-by-side.
// Since Unsplash images don't match for real before/after, I'll use a "Galeria de Resultados" 
// with beautiful individual portraits representing "Resultados Reais" to avoid fake comparisons.

const galleryImages = [
    {
        title: "Beleza Natural",
        category: "Harmonização",
        image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1887&auto=format&fit=crop",
        desc: "Equilíbrio de proporções"
    },
    {
        title: "Rejuvenescimento",
        category: "Bioestimuladores",
        image: "https://images.unsplash.com/photo-1552699182-398a28db9d92?q=80&w=1888&auto=format&fit=crop",
        desc: "Pele firme e radiante"
    },
    {
        title: "Contorno Labial",
        category: "Preenchimento",
        image: "https://images.unsplash.com/photo-1564485377539-4af72d1f6a2f?q=80&w=1887&auto=format&fit=crop", // Focused on face/lips
        desc: "Volume na medida certa"
    },
    {
        title: "Fox Eyes",
        category: "Fios de Sustentação",
        image: "https://images.unsplash.com/photo-1534008772393-3d1d61266382?q=80&w=1887&auto=format&fit=crop",
        desc: "Olhar marcante"
    }
];

export const Gallery = () => {
    return (
        <section id="gallery" className="py-24 bg-stone-50">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-primary-400 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                        Portfolio
                    </span>
                    <h2 className="text-4xl font-serif text-gray-900 mb-6">
                        Resultados Reais
                    </h2>
                    <p className="text-gray-600 font-light leading-relaxed text-lg">
                        Cada rosto é único. Confira alguns resultados que evidenciam nossa busca pela naturalidade e sofisticação.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {galleryImages.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                                <span className="text-primary-300 text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                                    {item.category}
                                </span>
                                <h3 className="text-white text-xl font-serif mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                                    {item.title}
                                </h3>
                                <p className="text-stone-300 text-sm font-light transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    {/* Placeholder for Instagram link */}
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-900 hover:text-primary-500 transition-colors font-medium border-b border-gray-900 hover:border-primary-500 pb-1 uppercase tracking-widest text-xs">
                        Ver mais no Instagram
                    </a>
                </div>
            </div>
        </section>
    );
};
