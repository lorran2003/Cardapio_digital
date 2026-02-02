"use client"
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Store, Truck, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/useCart';
import { APP_CONFIG } from '@/constants/config';

interface CheckoutFormData {
    name: string;
    phone: string;
    address?: string;
    neighborhood?: string;
    complement?: string;
    paymentMethod: string;
}

export default function PedidoPage() {
    const { items, total } = useCart();
    const router = useRouter();
    const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
    
    const { 
        register, 
        handleSubmit, 
        setValue,
        watch,
        formState: { errors } 
    } = useForm<CheckoutFormData>({
        shouldUnregister: true,
        defaultValues: {
            paymentMethod: 'pix'
        }
    });

    useEffect(() => {
        if (items.length === 0) {
            router.push('/');
        }
    }, [items, router]);

    useEffect(() => {
        // Load saved data
        const savedData = localStorage.getItem('checkoutData');
        if (savedData) {
            const parsedData = JSON.parse(savedData);
            setValue('name', parsedData.name);
            setValue('phone', parsedData.phone);
            if (parsedData.address) setValue('address', parsedData.address);
            if (parsedData.neighborhood) setValue('neighborhood', parsedData.neighborhood);
            if (parsedData.complement) setValue('complement', parsedData.complement);
        }
    }, [setValue]);

    const onSubmit = (data: CheckoutFormData) => {
        // Save user data
        localStorage.setItem('checkoutData', JSON.stringify({
            name: data.name,
            phone: data.phone,
            address: data.address,
            neighborhood: data.neighborhood,
            complement: data.complement
        }));

        // Construct message
        let message = `*NOVO PEDIDO*\n\n`;
        
        message += `*Itens:*\n`;
        items.forEach(item => {
            message += `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
        });
        
        message += `\n*Total: R$ ${total.toFixed(2)}*\n\n`;
        
        message += `*Forma de Entrega:* ${deliveryMethod === 'delivery' ? 'Entrega' : 'Retirada'}\n`;
        message += `*Cliente:* ${data.name}\n`;
        message += `*Telefone:* ${data.phone}\n`;
        
        if (deliveryMethod === 'delivery') {
            message += `*Endereço:* ${data.address}, ${data.neighborhood}\n`;
            if (data.complement) message += `*Complemento:* ${data.complement}\n`;
        }
        
        message += `*Pagamento:* ${data.paymentMethod.toUpperCase()}`;

        const whatsappUrl = `https://wa.me/${APP_CONFIG.whatsapp.phone}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    if (items.length === 0) return null;

    return (
        <div className="min-h-screen bg-zinc-950 text-white pb-20">
            <header className="bg-zinc-900/50 backdrop-blur-md border-b border-white/5 sticky top-0 z-10">
                <div className="container mx-auto px-4 h-16 flex items-center gap-4">
                    <Link href="/" className="p-2 hover:bg-white/5 rounded-full transition-colors">
                        <ArrowLeft size={24} />
                    </Link>
                    <h1 className="text-xl font-bold">Finalizar Pedido</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-4xl">
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Order Summary */}
                    <div className="space-y-6">
                        <div className="bg-zinc-900 rounded-2xl p-6 border border-white/5">
                            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <ShoppingBag size={20} className="text-yellow-400" />
                                Resumo do Pedido
                            </h2>
                            <div className="space-y-4 max-h-96 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
                                {items.map(item => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-medium text-sm">{item.name}</h3>
                                                <span className="font-bold text-sm">R$ {(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                            <p className="text-zinc-400 text-xs mt-1">Qtd: {item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-white/5 mt-4 pt-4 space-y-2">
                                <div className="flex justify-between text-zinc-400">
                                    <span>Subtotal</span>
                                    <span>R$ {total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold text-white pt-2">
                                    <span>Total</span>
                                    <span className="text-yellow-400">R$ {total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Checkout Form */}
                    <div className="space-y-6">
                        {/* Delivery Method Toggle */}
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setDeliveryMethod('delivery')}
                                className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                                    deliveryMethod === 'delivery'
                                        ? 'bg-yellow-400/10 border-yellow-400 text-yellow-400'
                                        : 'bg-zinc-900 border-white/5 text-zinc-400 hover:bg-zinc-800'
                                }`}
                            >
                                <Truck size={24} />
                                <span className="font-medium">Entrega</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setDeliveryMethod('pickup')}
                                className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                                    deliveryMethod === 'pickup'
                                        ? 'bg-yellow-400/10 border-yellow-400 text-yellow-400'
                                        : 'bg-zinc-900 border-white/5 text-zinc-400 hover:bg-zinc-800'
                                }`}
                            >
                                <Store size={24} />
                                <span className="font-medium">Retirada</span>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="bg-zinc-900 rounded-2xl p-6 border border-white/5 space-y-4">
                                <h2 className="text-lg font-bold mb-4">Seus Dados</h2>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-sm text-zinc-400 mb-1 block">Nome Completo</label>
                                        <input
                                            {...register("name", { required: "Nome é obrigatório" })}
                                            className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                                            placeholder="Digite seu nome"
                                        />
                                        {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
                                    </div>

                                    <div>
                                        <label className="text-sm text-zinc-400 mb-1 block">Telefone</label>
                                        <input
                                            {...register("phone", { required: "Telefone é obrigatório" })}
                                            className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                                            placeholder="(00) 00000-0000"
                                        />
                                        {errors.phone && <span className="text-red-500 text-xs">{errors.phone.message}</span>}
                                    </div>
                                </div>
                            </div>

                            {deliveryMethod === 'delivery' && (
                                <div className="bg-zinc-900 rounded-2xl p-6 border border-white/5 space-y-4 animate-in fade-in slide-in-from-top-4">
                                    <h2 className="text-lg font-bold mb-4">Endereço de Entrega</h2>
                                    
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-sm text-zinc-400 mb-1 block">CEP / Endereço</label>
                                            <input
                                                {...register("address", { required: "Endereço é obrigatório para entrega" })}
                                                className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                                                placeholder="Rua, Número"
                                            />
                                            {errors.address && <span className="text-red-500 text-xs">{errors.address.message}</span>}
                                        </div>

                                        <div>
                                            <label className="text-sm text-zinc-400 mb-1 block">Bairro</label>
                                            <input
                                                {...register("neighborhood", { required: "Bairro é obrigatório para entrega" })}
                                                className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                                                placeholder="Seu bairro"
                                            />
                                            {errors.neighborhood && <span className="text-red-500 text-xs">{errors.neighborhood.message}</span>}
                                        </div>

                                        <div>
                                            <label className="text-sm text-zinc-400 mb-1 block">Complemento (Opcional)</label>
                                            <input
                                                {...register("complement")}
                                                className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                                                placeholder="Apto, Bloco, Ponto de referência"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="bg-zinc-900 rounded-2xl p-6 border border-white/5 space-y-4">
                                <h2 className="text-lg font-bold mb-4">Pagamento</h2>
                                <div className="grid grid-cols-2 gap-3">
                                    <label className="cursor-pointer">
                                        <input
                                            type="radio"
                                            value="pix"
                                            {...register("paymentMethod")}
                                            className="peer sr-only"
                                        />
                                        <div className="rounded-xl border border-white/10 bg-zinc-800 p-4 text-center transition-all peer-checked:border-yellow-400 peer-checked:bg-yellow-400/10 peer-checked:text-yellow-400 hover:bg-zinc-700">
                                            PIX
                                        </div>
                                    </label>
                                    <label className="cursor-pointer">
                                        <input
                                            type="radio"
                                            value="card"
                                            {...register("paymentMethod")}
                                            className="peer sr-only"
                                        />
                                        <div className="rounded-xl border border-white/10 bg-zinc-800 p-4 text-center transition-all peer-checked:border-yellow-400 peer-checked:bg-yellow-400/10 peer-checked:text-yellow-400 hover:bg-zinc-700">
                                            Cartão
                                        </div>
                                    </label>
                                    <label className="cursor-pointer">
                                        <input
                                            type="radio"
                                            value="money"
                                            {...register("paymentMethod")}
                                            className="peer sr-only"
                                        />
                                        <div className="rounded-xl border border-white/10 bg-zinc-800 p-4 text-center transition-all peer-checked:border-yellow-400 peer-checked:bg-yellow-400/10 peer-checked:text-yellow-400 hover:bg-zinc-700">
                                            Dinheiro
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 rounded-xl shadow-lg shadow-yellow-400/20 transition-all text-lg"
                            >
                                Enviar Pedido no WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}
