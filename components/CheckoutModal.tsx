'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export interface UserData {
    name: string;
    phone: string;
    address: string;
    neighborhood: string;
    complement?: string;
}

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (userData: UserData) => void;
}

export function CheckoutModal({ isOpen, onClose, onConfirm }: CheckoutModalProps) {
    const { 
        register, 
        handleSubmit, 
        setValue, 
        reset,
        formState: { errors } 
    } = useForm<UserData>();

    useEffect(() => {
        if (isOpen) {
            const savedData = localStorage.getItem('checkoutData');
            if (savedData) {
                const parsedData = JSON.parse(savedData);
                // Usando reset para preencher todos os campos de uma vez ou setValue individualmente
                reset(parsedData);
            }
        }
    }, [isOpen, reset]);

    const onSubmit = (data: UserData) => {
        localStorage.setItem('checkoutData', JSON.stringify(data));
        onConfirm(data);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] bg-zinc-900 border-white/10 text-white ">
                <DialogHeader>
                    <DialogTitle className="text-white">Finalizar Pedido</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                        Preencha seus dados para entrega. Eles serão salvos para próximos pedidos.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right text-zinc-300">
                            Nome
                        </Label>
                        <div className="col-span-3">
                            <Input
                                id="name"
                                {...register("name", { required: "Nome é obrigatório" })}
                                className={`bg-zinc-800 border-white/10 text-white focus-visible:ring-yellow-400 ${errors.name ? 'border-red-500' : ''}`}
                                placeholder="Seu nome completo"
                            />
                            {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="phone" className="text-right text-zinc-300">
                            Telefone
                        </Label>
                        <div className="col-span-3">
                            <Input
                                id="phone"
                                {...register("phone", { required: "Telefone é obrigatório" })}
                                className={`bg-zinc-800 border-white/10 text-white focus-visible:ring-yellow-400 ${errors.phone ? 'border-red-500' : ''}`}
                                placeholder="(00) 00000-0000"
                            />
                            {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="address" className="text-right text-zinc-300">
                            Endereço
                        </Label>
                        <div className="col-span-3">
                            <Input
                                id="address"
                                {...register("address", { required: "Endereço é obrigatório" })}
                                className={`bg-zinc-800 border-white/10 text-white focus-visible:ring-yellow-400 ${errors.address ? 'border-red-500' : ''}`}
                                placeholder="Rua, Número"
                            />
                            {errors.address && <span className="text-red-500 text-xs mt-1">{errors.address.message}</span>}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="neighborhood" className="text-right text-zinc-300">
                            Bairro
                        </Label>
                        <div className="col-span-3">
                            <Input
                                id="neighborhood"
                                {...register("neighborhood", { required: "Bairro é obrigatório" })}
                                className={`bg-zinc-800 border-white/10 text-white focus-visible:ring-yellow-400 ${errors.neighborhood ? 'border-red-500' : ''}`}
                                placeholder="Seu bairro"
                            />
                            {errors.neighborhood && <span className="text-red-500 text-xs mt-1">{errors.neighborhood.message}</span>}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="complement" className="text-right text-zinc-300">
                            Comp.
                        </Label>
                        <div className="col-span-3">
                            <Input
                                id="complement"
                                {...register("complement")}
                                className="bg-zinc-800 border-white/10 text-white focus-visible:ring-yellow-400"
                                placeholder="Apto, Bloco, Ref."
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button 
                            type="submit"
                            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold w-full sm:w-auto"
                        >
                            Enviar Pedido
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
