import Link from "next/link";
import { Gift, Heart, Star, PackageOpen, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#025940] selection:bg-[#21BF92] selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-[#025940]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter">
            Dulces Sivar
          </div>
          <div className="flex gap-6 items-center text-sm font-medium">
            <Link href="#services" className="hover:text-[#21BF92] transition">Servicios</Link>
            <Link href="#about" className="hover:text-[#21BF92] transition">Nosotros</Link>
            <Link href="/user" className="px-5 py-2.5 rounded-full bg-[#025940] text-white hover:bg-[#025940]/90 transition shadow-sm">
              Mi Cuenta
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[#025940] -z-10" />
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#C2D914] via-transparent to-transparent -z-10" />
        
        <div className="max-w-4xl mx-auto text-center text-[#F2F2F2]">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
            Regalos y Momentos <br/>
            <span className="text-[#C2D914] italic font-serif">Inolvidables</span>
          </h1>
          <p className="text-lg md:text-xl text-[#F2F2F2]/80 leading-relaxed mb-12 max-w-2xl mx-auto font-light">
            Creamos experiencias premium a través de regalos y cajas personalizadas. Desde chocolates y rosas hasta grabados láser, diseñados para sorprender.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#customize" className="group px-8 py-4 rounded-full bg-[#F29422] text-white font-medium hover:bg-[#d87c14] transition-all flex items-center gap-2">
              Personaliza tu Caja
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-24 px-6 bg-[#F2F2F2]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Lo que hacemos</h2>
            <p className="text-[#025940]/70 max-w-2xl mx-auto">Cada regalo es único y cuenta una historia. Nos especializamos en crear detalles que hablan por ti.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#025940]/5 hover:shadow-md transition group">
              <div className="w-14 h-14 bg-[#21BF92]/10 rounded-2xl flex items-center justify-center mb-6 text-[#21BF92] group-hover:scale-110 transition-transform">
                <Gift className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Cajas Personalizadas</h3>
              <p className="text-[#025940]/70 leading-relaxed">Decoramos cada caja a tu gusto. Selecciona bombones, golosinas y detalles que la harán perfectamente adaptada a esa persona especial.</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#025940]/5 hover:shadow-md transition group">
              <div className="w-14 h-14 bg-[#F29422]/10 rounded-2xl flex items-center justify-center mb-6 text-[#F29422] group-hover:scale-110 transition-transform">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Grabado Láser y Decoración</h3>
              <p className="text-[#025940]/70 leading-relaxed">Tazas y bases grabadas con mensajes eternos. Agregamos el toque personal con mensajes en madera y texturas naturales.</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#025940]/5 hover:shadow-md transition group">
              <div className="w-14 h-14 bg-[#025940]/10 rounded-2xl flex items-center justify-center mb-6 text-[#025940] group-hover:scale-110 transition-transform">
                <Star className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Eventos y Canastas</h3>
              <p className="text-[#025940]/70 leading-relaxed">No importa si es una canasta navideña corporativa o regalos para un evento, preparamos volúmenes que mantienen la máxima calidad.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                El Arte de <span className="text-[#21BF92]">Regalar</span>
              </h2>
              <p className="text-lg text-[#025940]/70 leading-relaxed">
                Nuestra plataforma te permite un nivel de personalización nunca antes visto. Diseña tu regalo desde cero, agrega dedicatorias, elige los productos y observa cómo toma forma.
              </p>
              <ul className="space-y-4">
                {[
                  "Selección curada de chocolates y flores",
                  "Dedicatorias escritas a mano o grabadas",
                  "Cajas en diferentes tamaños y estilos",
                  "Seguimiento completo de tu pedido"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#C2D914]/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#025940]"></div>
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-[#025940]/5 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
              <div className="bg-[#F2F2F2] aspect-[4/5] rounded-[3rem] p-8 flex items-center justify-center border border-white/50 shadow-2xl relative overflow-hidden group">
                {/* Placeholder Image/Icon element to represent premium feel */}
                <PackageOpen className="w-32 h-32 text-[#025940]/20 group-hover:scale-110 transition duration-700" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur rounded-2xl p-4 shadow-lg border border-white">
                  <p className="text-sm font-semibold">Caja Premium "Sivar"</p>
                  <p className="text-xs text-[#025940]/60 mt-1">Chocolates finos, taza grabada y rosas rojas.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="bg-[#025940] text-[#F2F2F2] py-20 px-6 mt-12 text-center">
         <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para crear tu regalo?</h2>
         <p className="text-[#F2F2F2]/70 max-w-xl mx-auto mb-10">Crea una cuenta para diseñar tu primera caja y tener acceso a nuestro constructor interactivo.</p>
         <Link href="/user" className="inline-block px-8 py-4 rounded-full bg-[#F29422] text-white font-semibold hover:bg-[#d87c14] transition-all">
           Empezar ahora
         </Link>
      </footer>
    </div>
  );
}
