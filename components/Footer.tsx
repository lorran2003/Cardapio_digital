import { Clock, MapPin, Phone, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-black border-t border-white/5 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-500/10">
                <span className="text-xl">🍔</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">BurgerHub</span>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              Experiência gastronômica única com ingredientes selecionados e preparo artesanal. O melhor sabor da cidade, entregue na sua porta.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-yellow-500 hover:text-black transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Clock size={18} className="text-yellow-400" />
              Horários
            </h3>
            <div className="space-y-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <p className="text-zinc-400 text-sm mb-1">Segunda a Sexta</p>
                <p className="text-white font-semibold">11:00 - 22:00</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <p className="text-zinc-400 text-sm mb-1">Sábado e Domingo</p>
                <p className="text-white font-semibold">12:00 - 23:00</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <MapPin size={18} className="text-yellow-400" />
              Localização
            </h3>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-2">
              <p className="text-white font-medium">Burger Street, 123</p>
              <p className="text-zinc-400">Bairro Gastronômico</p>
              <p className="text-zinc-400">São Paulo, SP</p>
              <a href="#" className="inline-block text-yellow-400 text-sm mt-2 hover:underline">
                Ver no mapa →
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Phone size={18} className="text-yellow-400" />
              Contato
            </h3>
            <div className="space-y-4">
              <p className="text-zinc-400">
                Dúvidas ou pedidos especiais? Entre em contato conosco.
              </p>
              <a href="tel:+5511999999999" className="block text-2xl font-bold text-white hover:text-yellow-400 transition-colors">
                (11) 99999-9999
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 w-full"
              >
                <span>💬</span>
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} BurgerHub. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
