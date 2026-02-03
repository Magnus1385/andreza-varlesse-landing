import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { CONFIG } from '../config';

export const FloatingWhatsApp = () => {
    return (
        <motion.a
            href={CONFIG.CONTACT.WHATSAPP_LINK} // Replace with actual number
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.3 }}
            whileHover={{ scale: 1.1 }}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20bd5a] transition-colors"
            aria-label="Fale conosco no WhatsApp"
        >
            <MessageCircle size={28} />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
        </motion.a>
    );
};
