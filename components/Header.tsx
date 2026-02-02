import { ButtonCart, ButtonCartProps } from "./ui/ButtonCart";

export function Header({ itemCount, setIsOpen }: ButtonCartProps) {

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-300 w-sreen">
      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-yellow-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative w-12 h-12 bg-linear-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/20 group-hover:scale-105 transition-transform duration-300">
              <span className="text-2xl">🍔</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white tracking-tight group-hover:text-yellow-400 transition-colors">BurgerHub</span>
            <span className="text-xs text-zinc-400 font-medium tracking-wider">PREMIUM BURGERS</span>
          </div>
        </div>
        <ButtonCart itemCount={itemCount} setIsOpen={setIsOpen} />
      </div>
    </header>
  );
}
