import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';
import { ProductInterface } from '../types/product';

interface Props extends ProductInterface {
  addCart: (product: ProductInterface) => void;
}

export function ProductCard({ id, description, image, name, price, category, addCart }: Props) {

  const handleClick = () => {
    const product = { id, description, image, name, price, category };
    addCart(product);
  }

  return (
    <div
      className="group bg-zinc-800 rounded-md overflow-hidden border-2 border-white/5 transition-all duration-300 shadow-md shadow-black/20 hover:shadow-yellow-500/10 grid md:grid-cols-3 lg:grid-cols-5 items-center gap-2.5 p-2.5"
    >
      <div className="md:col-span-2 lg:col-span-4 max-md:order-2">
        <div>
          <div className="mb-4">
            <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider mb-2 block">
              {category}
            </span>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors leading-tight">
              {name}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2">
              {description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
          <div className="flex flex-col">
            <span className="text-xs text-zinc-500">Preço</span>
            <span className="text-2xl font-bold text-white">
              R$ {price.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClick}
            className="group/btn relative overflow-hidden bg-yellow-400 hover:bg-yellow-300 text-black px-5 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-yellow-400/20"
          >
            <span className="relative z-10">Adicionar</span>
            <ShoppingCart size={18} className="relative z-10" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
          </motion.button>
        </div>
      </div>

      <div className="w-full max-md:order-1">
        <div className="relative h-56 overflow-hidden rounded-md m-auto">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-r from-zinc-900 via-transparent to-transparent opacity-80 rounded-md"></div>
      </div>
    </div>
  );
}
