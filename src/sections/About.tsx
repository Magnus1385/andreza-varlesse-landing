import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CONFIG } from '../config';

export const About = () => {
    return (
        <section id="about" className="py-24 bg-stone-50 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute right-0 bottom-0 w-1/3 h-2/3 bg-primary-100/30 rounded-tl-[100px] -z-0" />

            <div className="container-custom relative z-10 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Image Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative order-2 md:order-1"
                >
                    <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop"
                            alt="Dra. Andreza Varlesse"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -right-6 z-20 bg-white p-6 rounded-xl shadow-xl max-w-[200px] hidden md:block">
                        <p className="font-serif text-3xl text-primary-500 mb-1">5+</p>
                        <p className="text-gray-600 text-sm leading-tight">Anos transformando vidas e autoestimas.</p>
                    </div>
                </motion.div>

                {/* Content Side */}
                <div className="order-1 md:order-2">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-12 h-[1px] bg-primary-400"></span>
                            <span className="block text-primary-600 font-bold tracking-[0.2em] uppercase text-xs">
                                A Especialista
                            </span>
                        </div>

                        <h2 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-6">
                            {CONFIG.COMPANY_NAME}
                        </h2>

                        <h3 className="text-xl text-primary-500 font-medium mb-6">
                            {CONFIG.PROFESSIONAL_TITLE}
                        </h3>

                        <p className="text-gray-600 text-lg leading-relaxed mb-6 font-light">
                            Minha missão é realçar sua beleza natural através de procedimentos seguros e personalizados. Acredito que a estética avançada deve ser usada para elevar a autoestima, respeitando sempre a individualidade de cada paciente.
                        </p>

                        <p className="text-gray-600 text-lg leading-relaxed mb-8 font-light">
                            Com atualização constante em congressos e cursos, trago o que há de mais moderno na biomedicina estética para oferecer resultados elegantes e duradouros.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {[
                                "Atendimento humanizado e personalizado",
                                "Técnicas minimamente invasivas",
                                "Produtos de alta qualidade e segurança",
                                "Acompanhamento pós-procedimento completo"
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-500 flex-shrink-0">
                                        <Check size={14} strokeWidth={3} />
                                    </div>
                                    <span className="text-gray-700">{item}</span>
                                </li>
                            ))}
                        </ul>

                    </motion.div>
                </div>
            </div>
        </section>
    );
};
