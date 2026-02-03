import { motion } from 'framer-motion';
import { Sparkles, Syringe, Heart, Star, Shield, Smile } from 'lucide-react';

const services = [
    {
        title: 'Harmonização Facial',
        description: 'Equilíbrio e simetria para realçar seus traços naturais com técnicas avançadas.',
        icon: Smile,
    },
    {
        title: 'Toxina Botulínica',
        description: 'Suavização de rugas e linhas de expressão, prevenindo o envelhecimento precoce.',
        icon: Sparkles,
    },
    {
        title: 'Preenchimento Labial',
        description: 'Volume, contorno e hidratação para lábios desenhados e harmônicos.',
        icon: Heart,
    },
    {
        title: 'Bioestimuladores',
        description: 'Estímulo potente de colágeno para recuperar a firmeza e a qualidade da pele.',
        icon: Star,
    },
    {
        title: 'Fios de Sustentação',
        description: 'Lifting facial não cirúrgico que reposiciona os tecidos e estimula colágeno.',
        icon: Syringe,
    },
    {
        title: 'Skinbooster',
        description: 'Hidratação profunda injetável que devolve o viço e a luminosidade da pele.',
        icon: Shield,
    },
];

export const Services = () => {
    return (
        <section id="services" className="py-24 bg-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[radial-gradient(#C5A572_1px,transparent_1px)] [background-size:20px_20px]" />

            <div className="container-custom relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-primary-400 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                        Nossos Procedimentos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
                        Excelência em Cada Detalhe
                    </h2>
                    <p className="text-gray-600 font-light leading-relaxed text-lg">
                        Protocolos personalizados que unem ciência e arte para resultados naturais e sofisticados.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group p-8 bg-stone-50 rounded-2xl hover:bg-white hover:shadow-[0_20px_40px_-15px_rgba(197,165,114,0.15)] transition-all duration-500 border border-transparent hover:border-primary-100"
                        >
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary-400 group-hover:text-white transition-colors duration-500 text-primary-400 border border-stone-100 group-hover:border-primary-400 group-hover:scale-110 transform">
                                <service.icon size={26} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-2xl font-serif text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-500 font-light text-base leading-relaxed group-hover:text-gray-600">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a href="#contact" className="inline-block border-b border-primary-400 text-primary-600 pb-1 font-medium uppercase tracking-widest text-xs hover:text-primary-800 transition-colors">
                        Ver todos os tratamentos
                    </a>
                </div>
            </div>
        </section>
    );
};
