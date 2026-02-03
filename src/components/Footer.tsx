import { useState } from 'react';
import { LegalModal } from './LegalModal'; // Ensure this matches your file structure
import { CONFIG } from '../config';

export const Footer = () => {
    const [modalState, setModalState] = useState<{ isOpen: boolean; type: 'privacy' | 'terms'; title: string }>({
        isOpen: false,
        type: 'privacy',
        title: ''
    });

    const openModal = (type: 'privacy' | 'terms', title: string) => {
        setModalState({ isOpen: true, type, title });
    };

    const closeModal = () => {
        setModalState(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <footer className="bg-stone-950 text-white pt-20 pb-10 border-t border-stone-900">
            <LegalModal
                isOpen={modalState.isOpen}
                onClose={closeModal}
                title={modalState.title}
                type={modalState.type}
            />

            <div className="container-custom grid md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-2">
                    <a href="#" className="text-2xl font-serif font-medium tracking-wide text-white block mb-6">
                        DRA. ANDREZA <span className="text-primary-400">VARLESSE</span>
                    </a>
                    <p className="text-stone-400 font-light max-w-sm leading-relaxed">
                        Clínica de estética avançada dedicada a realçar sua beleza com naturalidade, segurança e sofisticação.
                    </p>
                </div>

                <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-primary-400 mb-6">Links Rápidos</h4>
                    <ul className="space-y-4">
                        <li><a href="#hero" className="text-stone-400 hover:text-white transition-colors">Início</a></li>
                        <li><a href="#about" className="text-stone-400 hover:text-white transition-colors">Sobre</a></li>
                        <li><a href="#services" className="text-stone-400 hover:text-white transition-colors">Tratamentos</a></li>
                        <li><a href="#contact" className="text-stone-400 hover:text-white transition-colors">Contato</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-primary-400 mb-6">Legal</h4>
                    <ul className="space-y-4">
                        <li>
                            <button
                                onClick={() => openModal('privacy', 'Política de Privacidade')}
                                className="text-stone-400 hover:text-white transition-colors text-left"
                            >
                                Política de Privacidade
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => openModal('terms', 'Termos de Uso')}
                                className="text-stone-400 hover:text-white transition-colors text-left"
                            >
                                Termos de Uso
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container-custom pt-8 border-t border-stone-900 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-stone-600 font-light tracking-wider uppercase">
                <p>&copy; {new Date().getFullYear()} {CONFIG.COMPANY_NAME}. Todos os direitos reservados.</p>
                <div className="mt-4 md:mt-0">
                    Desenvolvido com excelência.
                </div>
            </div>
        </footer>
    );
};
