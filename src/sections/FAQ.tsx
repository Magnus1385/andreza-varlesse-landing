import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: 'Os procedimentos são dolorosos?',
        answer: 'Prezamos pelo máximo conforto dos nossos pacientes. Utilizamos anestésicos tópicos potentes e, em alguns casos, bloqueios anestésicos (semelhantes aos de dentista), tornando os procedimentos muito toleráveis e praticamente indolores.'
    },
    {
        question: 'Quanto tempo dura o efeito do Botox?',
        answer: 'A toxina botulínica tem duração média de 3 a 6 meses, variando conforme o metabolismo de cada paciente e a força muscular da região tratada. Recomendamos manutenções periódicas para preservar os resultados.'
    },
    {
        question: 'O preenchimento labial fica artificial?',
        answer: 'Não. Nossa filosofia é o "Less is More". Buscamos sempre a naturalidade, respeitando as proporções do seu rosto. O objetivo é realçar sua beleza, não transformá-la em outra pessoa.'
    },
    {
        question: 'Posso voltar ao trabalho no mesmo dia?',
        answer: 'Para a maioria dos procedimentos, sim! Alguns podem causar leve inchaço ou pequenos hematomas, mas nada que impeça suas atividades sociais e profissionais imediatas. Todas as orientações pós-procedimento são passadas detalhadamente.'
    },
    {
        question: 'Qual é a idade ideal para começar?',
        answer: 'Não existe uma idade fixa. A indicação é baseada na necessidade clínica. O "Prejuvenation" (prevenção) tem sido muito procurado por pacientes a partir dos 25 anos para retardar os sinais do envelhecimento.'
    }
];

export const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 bg-white">
            <div className="container-custom max-w-4xl">
                <div className="text-center mb-16">
                    <span className="text-primary-400 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                        Dúvidas Frequentes
                    </span>
                    <h2 className="text-4xl font-serif text-gray-900">
                        Tire suas dúvidas
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-gray-100 rounded-2xl bg-stone-50 overflow-hidden transition-all duration-300 hover:border-primary-200"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <span className={`font-serif text-lg transition-colors ${openIndex === index ? 'text-primary-600' : 'text-gray-900'}`}>
                                    {faq.question}
                                </span>
                                <span className={`p-2 rounded-full transition-colors ${openIndex === index ? 'bg-primary-100 text-primary-600' : 'bg-white text-gray-400'}`}>
                                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                    >
                                        <div className="px-6 pb-6 text-gray-600 font-light leading-relaxed border-t border-primary-50/50 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
