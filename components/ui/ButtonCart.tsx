'use client';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export interface ButtonCartProps {
    itemCount: number;
    setIsOpen: (isOpen: boolean) => void;
}

export function ButtonCart({ itemCount, setIsOpen }: ButtonCartProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="w-fit bg-linear-to-r from-yellow-400 to-yellow-600 text-black rounded-full font-semibold shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 transition-all"
            aria-label="Abrir carrinho"
        >
            <div className="flex items-center gap-2 relative h-full w-full px-5 md:px-6 py-2.5 md:py-3">
                <ShoppingCart size={20} />
                <span className="hidden sm:inline">Carrinho</span>
                {itemCount > 0 && (
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-1 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                        {itemCount > 99 ? '99+' : itemCount}    
                    </motion.span>
                )}
            </div>
        </motion.button>
    )
}
