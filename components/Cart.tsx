'use client';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { CartItem } from '@/hooks/CartProvider';

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
    items: CartItem[];
    total: number;
    onUpdateQuantity: (id: string, quantity: number) => void;
    onRemoveItem: (id: string) => void;
}

export function Cart({
    isOpen,
    onClose,
    items,
    total,
    onUpdateQuantity,
    onRemoveItem,
}: CartProps) {
    const router = useRouter();

    const handleCheckoutClick = () => {
        onClose();
        router.push('/pedido');
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 h-full w-full max-w-md bg-zinc-950 z-50 shadow-2xl overflow-hidden flex flex-col md:max-w-lg border-l border-white/5"
                        >
                            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-zinc-900/50">
                                <div className="flex items-center gap-3">
                                    <ShoppingBag className="text-yellow-400" />
                                    <h2 className="text-xl font-bold text-white">Seu Pedido</h2>
                                </div>
                                <button
                                    type="button"
                                    title="Fechar o carrinho"
                                    onClick={onClose}
                                    className="text-zinc-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                                    aria-label="Fechar carrinho"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                                {items.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center p-8">
                                        <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                                            <ShoppingBag size={40} className="text-zinc-600" />
                                        </div>
                                        <p className="text-white font-bold text-xl mb-2">Seu carrinho está vazio</p>
                                        <p className="text-zinc-500 max-w-xs mx-auto">
                                            Parece que você ainda não escolheu nada. Que tal dar uma olhada no nosso cardápio?
                                        </p>
                                        <button 
                                            onClick={onClose}
                                            className="mt-8 px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-colors border border-white/5"
                                        >
                                            Ver Cardápio
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {items.map((item) => (
                                            <motion.div
                                                key={item.id}
                                                layout
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                className="bg-zinc-900/50 rounded-2xl p-4 border border-white/5 group hover:border-white/10 transition-colors"
                                            >
                                                <div className="flex gap-4">
                                                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                    <div className="flex-1 flex flex-col justify-between">
                                                        <div>
                                                            <div className="flex justify-between items-start gap-2">
                                                                <h3 className="font-semibold text-white line-clamp-1">{item.name}</h3>
                                                                <button
                                                                    type="button"
                                                                    title="Remover item"
                                                                    onClick={() => onRemoveItem(item.id)}
                                                                    className="text-zinc-500 hover:text-red-400 transition-colors"
                                                                >
                                                                    <Trash2 size={18} />
                                                                </button>
                                                            </div>
                                                            <p className="text-yellow-400 font-bold mt-1">
                                                                R$ {item.price.toFixed(2).replace('.', ',')}
                                                            </p>
                                                        </div>
                                                        
                                                        <div className="flex items-center gap-4 mt-2">
                                                            <div className="flex items-center gap-3 bg-black/20 rounded-lg p-1 border border-white/5">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                                                    className="w-7 h-7 rounded-md bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors disabled:opacity-50"
                                                                    disabled={item.quantity <= 1}
                                                                >
                                                                    <Minus size={14} className="text-white" />
                                                                </button>
                                                                <span className="text-sm font-medium text-white w-4 text-center">{item.quantity}</span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                                    className="w-7 h-7 rounded-md bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                                                                >
                                                                    <Plus size={14} className="text-white" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {items.length > 0 && (
                                <div className="p-6 bg-zinc-900 border-t border-white/5 space-y-4">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-zinc-400">
                                            <span>Subtotal</span>
                                            <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                                        </div>
                                        <div className="flex justify-between text-zinc-400">
                                            <span>Entrega</span>
                                            <span className="text-green-400">Grátis</span>
                                        </div>
                                        <div className="flex justify-between text-xl font-bold text-white pt-4 border-t border-white/5">
                                            <span>Total</span>
                                            <span className="text-yellow-400">R$ {total.toFixed(2).replace('.', ',')}</span>
                                        </div>
                                    </div>
                                    
                                    <button
                                        onClick={handleCheckoutClick}
                                        className="w-full bg-linear-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-500/20 hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2 group"
                                    >
                                        Finalizar Pedido
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
