import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import { CONFIG } from '../config';
import { useState } from 'react';

export const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, phone, message } = formData;

        // Format the message for WhatsApp
        const text = `*Olá, vim pelo site!*%0A%0A*Nome:* ${name}%0A*Telefone:* ${phone}%0A*Mensagem:* ${message}`;

        // Use the WhatsApp link from config but remove the link structure to just get the number if needed, 
        // OR just use the number if it's stored raw. 
        // CONFIG.CONTACT.WHATSAPP usually has format "(11) ...". 
        // CONFIG.CONTACT.WHATSAPP_LINK usually has "https://wa.me/..."

        // Let's use the WHATSAPP_LINK base or raw number. 
        // Config has `WHATSAPP_LINK: "https://wa.me/5511999999999"`

        const whatsappUrl = `${CONFIG.CONTACT.WHATSAPP_LINK}?text=${text}`;

        window.open(whatsappUrl, '_blank');
    };
    return (
        <section id="contact" className="py-24 bg-white relative">
            <div className="container-custom grid lg:grid-cols-2 gap-16">

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-primary-400 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                        Fale Conosco
                    </span>
                    <h2 className="text-4xl font-serif text-gray-900 mb-8">
                        Entre em contato e agende sua avaliação
                    </h2>
                    <p className="text-gray-600 text-lg font-light mb-10 leading-relaxed">
                        Estamos prontos para esclarecer suas dúvidas e agendar o melhor horário para você. Sua jornada de beleza começa aqui.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-serif text-lg text-gray-900 mb-1">Localização</h4>
                                <p className="text-gray-600 font-light">{CONFIG.CONTACT.ADDRESS}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-serif text-lg text-gray-900 mb-1">Telefone / WhatsApp</h4>
                                <p className="text-gray-600 font-light">{CONFIG.CONTACT.PHONE}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 shrink-0">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h4 className="font-serif text-lg text-gray-900 mb-1">Horário de Atendimento</h4>
                                <p className="text-gray-600 font-light">{CONFIG.CONTACT.HOURS.WEEKDAYS}<br />{CONFIG.CONTACT.HOURS.SATURDAY}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex gap-4">
                        <a href={CONFIG.SOCIAL.INSTAGRAM} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-primary-400 hover:text-white hover:border-primary-400 transition-all">
                            <Instagram size={20} />
                        </a>
                        <a href={CONFIG.SOCIAL.FACEBOOK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-primary-400 hover:text-white hover:border-primary-400 transition-all">
                            <Facebook size={20} />
                        </a>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-stone-50 p-8 md:p-10 rounded-3xl shadow-lg border border-stone-100"
                >
                    <h3 className="text-2xl font-serif text-gray-900 mb-6">Envie uma mensagem</h3>
                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Nome</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-primary-400 focus:ring-1 focus:ring-primary-400 outline-none transition-all"
                                placeholder="Seu nome completo"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Telefone</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-primary-400 focus:ring-1 focus:ring-primary-400 outline-none transition-all"
                                placeholder="(00) 00000-0000"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Mensagem</label>
                            <textarea
                                rows={4}
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-primary-400 focus:ring-1 focus:ring-primary-400 outline-none transition-all"
                                placeholder="Como podemos ajudar?"
                            />
                        </div>
                        <button type="submit" className="w-full py-4 bg-primary-400 text-white font-bold uppercase tracking-widest hover:bg-primary-500 transition-all shadow-md hover:shadow-lg rounded-lg leading-none">
                            Enviar no WhatsApp
                        </button>
                    </form>
                </motion.div>

            </div>

        </section >
    );
};
