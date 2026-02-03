import { motion } from 'framer-motion';
import { CONFIG } from '../config';

export const Hero = () => {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-50 pt-20">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-50/50 -skew-x-12 translate-x-32 z-0" />

            <div className="container-custom relative z-10 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-left"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span className="w-12 h-[1px] bg-primary-400"></span>
                        <span className="block text-primary-600 font-bold tracking-[0.2em] uppercase text-xs">
                            Estética Avançada & Harmonização
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-gray-900 leading-[1.1] mb-8">
                        A arte de <br />
                        realçar sua <br />
                        <span className="italic text-primary-500 font-light">beleza única</span>
                    </h1>

                    <p className="text-gray-600 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-light">
                        Protocolos exclusivos e personalizados para restaurar a autoestima e a jovialidade com naturalidade e sofisticação.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5">
                        <a
                            href={CONFIG.CONTACT.WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-10 py-4 bg-primary-400 text-white font-bold uppercase tracking-[0.15em] hover:bg-primary-500 transition-all hover:shadow-xl hover:-translate-y-1 text-center text-sm"
                        >
                            Agendar Avaliação
                        </a>
                        <a
                            href="#services"
                            className="px-10 py-4 border border-gray-300 text-gray-900 font-bold uppercase tracking-[0.15em] hover:border-primary-400 hover:text-primary-400 transition-all text-center text-sm"
                        >
                            Conhecer Procedimentos
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="relative hidden md:block"
                >
                    <div className="relative z-10 aspect-[3/4] max-h-[80vh] w-auto mx-auto rounded-t-[100px] overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent z-10" />
                        <img
                            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
                            alt={`${CONFIG.COMPANY_NAME} - Estética Avançada`}
                            className="w-full h-full object-cover object-center"
                        />
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-100 rounded-full blur-3xl -z-10 mix-blend-multiply opacity-70" />
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-200 rounded-full blur-3xl -z-10 mix-blend-multiply opacity-70" />
                </motion.div>
            </div>
        </section>
    );
};
