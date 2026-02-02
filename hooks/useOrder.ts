import { useEffect, useState } from "react";

interface OrderDetails {
    name: string;
    address: string;
    numberAddress: string;
    complement?: string;
    paymentMethod: 'dinheiro' | 'crédito' | 'débito' | 'pix';
}

export function useOrder() {
    const [isOpen, setIsOpen] = useState(false);

    const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(() => {
        try {
            const storage = localStorage.getItem(`orderDetails`);

            return storage ? JSON.parse(storage) : null;
        } catch (err) {
            console.error("Erro ao ler do localStorage", err);
            return null;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(`orderDetails`, JSON.stringify(orderDetails));
        } catch (err) {
            console.error("Erro ao salvar no localStorage", err);
        }
    }, [orderDetails]);

    return [orderDetails, setOrderDetails, isOpen, setIsOpen];
}