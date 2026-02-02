'use client';
import { motion } from 'framer-motion';
import { APP_CONFIG } from '../constants/config';

export default function Hero() {
  return (
    <section className="relative pt-20 min-h-[85vh] md:min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-yellow-900/20 via-black to-black"></div>
      
      <div className="absolute inset-0 opacity-30">
        <img
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=1920&h=1080&fit=crop"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Peça Seu
              <span className="block text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-yellow-600">
                Hambúrguer Favorito
              </span>
              Agora
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Ingredientes frescos, hambúrgueres artesanais, entregues direto para você via WhatsApp
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-yellow-400 to-yellow-600 rounded-full blur-3xl opacity-30"></div>
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=800&fit=crop"
                alt="Featured burger"
                className="relative rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
