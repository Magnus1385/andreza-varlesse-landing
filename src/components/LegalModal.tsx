import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { CONFIG } from '../config';

interface LegalModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    type: 'privacy' | 'terms';
}

export const LegalModal = ({ isOpen, onClose, title, type }: LegalModalProps) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
                    onClick={onClose}
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
                >
                    <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
                        <h3 className="text-xl font-serif text-gray-900">{title}</h3>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-stone-200 rounded-full transition-colors text-gray-500"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="p-8 overflow-y-auto prose prose-stone max-w-none text-gray-600 font-light text-sm leading-relaxed">
                        {type === 'privacy' ? (
                            <>
                                <p><strong>Última atualização: {new Date().toLocaleDateString()}</strong></p>
                                <p>A sua privacidade é importante para nós. É política da {CONFIG.COMPANY_NAME} respeitar a sua privacidade em relação a qualquer informação que possamos coletar no site.</p>

                                <h4>1. Coleta de Dados</h4>
                                <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento.</p>

                                <h4>2. Uso de Dados</h4>
                                <p>Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis ​​para evitar perdas e roubos.</p>

                                <h4>3. Compartilhamento</h4>
                                <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.</p>
                            </>
                        ) : (
                            <>
                                <p><strong>Última atualização: {new Date().toLocaleDateString()}</strong></p>
                                <h4>1. Termos</h4>
                                <p>Ao acessar ao site {CONFIG.COMPANY_NAME}, concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis.</p>

                                <h4>2. Uso de Licença</h4>
                                <p>É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site, apenas para visualização transitória pessoal e não comercial.</p>

                                <h4>3. Isenção de responsabilidade</h4>
                                <p>Os materiais no site são fornecidos 'como estão'. {CONFIG.COMPANY_NAME} não oferece garantias, expressas ou implícitas, e, por este meio, isenta e nega todas as outras garantias.</p>
                            </>
                        )}
                    </div>

                    <div className="p-6 border-t border-stone-100 bg-stone-50 text-right">
                        <button
                            onClick={onClose}
                            className="px-6 py-2 bg-primary-400 text-white text-xs font-bold uppercase tracking-widest hover:bg-primary-500 transition-colors rounded-lg"
                        >
                            Fechar
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
