import { ProductInterface } from "@/types/product";
import { createContext } from "react";
import { CartItem } from "./CartProvider";

export interface CartContextData {
    items: CartItem[];
    addItem: (product: ProductInterface) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    total: number;
    itemCount: number;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export const CartContext = createContext<CartContextData | undefined>(undefined);
