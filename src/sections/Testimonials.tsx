import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'Mariana Silva',
        procedure: 'Harmonização Facial',
        text: 'A Dra. Andreza é uma artista! O resultado ficou extremamente natural, exatamente como eu queria. Recuperei minha autoestima sem perder minha identidade.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop'
    },
    {
        name: 'Fernanda Costa',
        procedure: 'Preenchimento Labial',
        text: 'Mãos de fada! Não senti dor alguma e os meus lábios ficaram perfeitos. O atendimento é impecável do início ao fim.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop'
    },
    {
        name: 'Juliana Mendes',
        procedure: 'Bioestimuladores',
        text: 'Minha pele rejuvenescimento anos! O protocolo que a Dra. montou para mim foi perfeito. Profissionalismo e competência nota 1000.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
    }
];

export const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-stone-50 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <div className="absolute right-0 top-0 w-96 h-96 bg-primary-100 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute left-0 bottom-0 w-96 h-96 bg-primary-100 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
            </div>

            <div className="container-custom relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary-400 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                        Depoimentos
                    </span>
                    <h2 className="text-4xl font-serif text-gray-900 mb-6">
                        Histórias de Transformação
                    </h2>
                    <p className="text-gray-600 font-light leading-relaxed text-lg">
                        O que nossas pacientes dizem sobre suas experiências e resultados.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 relative group"
                        >
                            <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary-400 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Quote size={20} fill="currentColor" />
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary-100">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-serif text-lg text-gray-900 leading-tight">{item.name}</h4>
                                    <p className="text-xs text-primary-500 uppercase tracking-wider font-medium mt-1">{item.procedure}</p>
                                </div>
                            </div>

                            <div className="flex gap-1 mb-4 text-primary-400">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={14} fill="currentColor" />
                                ))}
                            </div>

                            <p className="text-gray-600 font-light italic leading-relaxed">
                                "{item.text}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
