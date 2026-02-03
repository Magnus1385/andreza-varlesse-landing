import { motion } from 'framer-motion';

export const Complementary = () => {
    return (
        <section id="complementary" className="py-24 bg-stone-900 text-white relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop"
                    alt="Background Spa"
                    className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-stone-900/60" />
            </div>

            <div className="container-custom relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary-400 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                        Cuidado Integral
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
                        Tratamentos Complementares
                    </h2>
                    <p className="text-stone-300 font-light leading-relaxed text-lg">
                        Potencialize seus resultados com terapias que unem saúde e estética.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 text-center text-white">
                    {[
                        { title: "Ozonioterapia", desc: "Terapia biooxidativa que melhora a oxigenação dos tecidos e combate radicais livres." },
                        { title: "Microagulhamento", desc: "Indução percutânea de colágeno para tratamento de cicatrizes, melasma e rejuvenescimento." },
                        { title: "Peeling Químico", desc: "Renovação celular para uma pele mais uniforme, lisa e radiante." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-primary-400/50 transition-colors"
                        >
                            <h3 className="text-xl font-serif text-primary-300 mb-4">{item.title}</h3>
                            <p className="text-stone-400 font-light leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
