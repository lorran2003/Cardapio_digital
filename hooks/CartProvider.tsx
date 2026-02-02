"use client";
import { ProductInterface } from "@/types/product";
import { ReactNode, useEffect, useState } from "react";
import { CartContext, CartContextData } from "./CartContext";

export interface CartItem extends ProductInterface {
    quantity: number;
}

export default function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    // Load from LocalStorage
    useEffect(() => {
        const savedCart = localStorage.getItem('@cardapio:cart');
        if (savedCart) {
            setItems(JSON.parse(savedCart));
        }
    }, []);

    // Save to LocalStorage
    useEffect(() => {
        localStorage.setItem('@cardapio:cart', JSON.stringify(items));
    }, [items]);

    useEffect(() => {
        if (!isOpen) {
            document.body.className = 'overflow-y-auto';
        } else {
            document.body.className = 'overflow-y-hidden';
        }
    }, [isOpen])

    const addItem = (product: ProductInterface) => {
        setItems(current => {
            const existing = current.find(item => item.id === product.id);
            if (existing) {
                return current.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...current, { ...product, quantity: 1 }];
        });
        setIsOpen(true);
    };

    const removeItem = (id: string) => {
        setItems(current => current.filter(item => item.id !== id));
    };

    const updateQuantity = (id: string, quantity: number) => {
        if (quantity <= 0) {
            removeItem(id);
            return;
        }
        setItems(current =>
            current.map(item =>
                item.id === id ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setItems([]);
    };

    const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const value : CartContextData = {
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        total,
        itemCount,
        isOpen,
        setIsOpen
    }

    return (
        <CartContext.Provider value={value}>
        { children }
        </CartContext.Provider>
    );
}