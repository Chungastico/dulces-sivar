import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { PackageOpen, Sparkles, MessageSquare, ArrowRight } from "lucide-react";

export default async function UserDashboard() {
  const user = await currentUser();

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight text-[#025940]">
            Dulces Sivar <span className="text-[#F29422]">•</span> Portal Cliente
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 hidden md:block">
              Bienvenido, {user?.firstName || "Usuario"}
            </span>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-[#025940] mb-8">Mis Pedidos y Cajas</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <PackageOpen className="text-[#21BF92]" /> 
                Caja en Preparación
              </h2>
              <div className="bg-[#025940]/5 rounded-2xl p-6 border border-[#21BF92]/20">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-semibold text-lg text-[#025940]">Pedido #SV-4029</p>
                    <p className="text-sm text-gray-500">Entrega programada: 15 de Octubre</p>
                  </div>
                  <span className="px-3 py-1 bg-[#C2D914]/20 text-[#025940] rounded-full text-xs font-medium">
                    Personalizando
                  </span>
                </div>
                
                <div className="space-y-4 mt-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#F29422]" /> Chocolates Finos</span>
                    <span className="font-medium">Seleccionados</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-2"><MessageSquare className="w-4 h-4 text-[#F29422]" /> Mensaje y Dedicatoria</span>
                    <button className="text-[#21BF92] font-semibold hover:underline">Agregar ahora</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
               <h2 className="text-xl font-semibold mb-4 text-[#025940]">Historial de Entregas</h2>
               <p className="text-gray-500 text-sm">Aún no tienes pedidos completados.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#025940] rounded-3xl p-8 text-[#F2F2F2] shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-transform">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#21BF92]/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-2xl font-bold mb-3">Crea una nueva caja</h3>
              <p className="text-[#F2F2F2]/80 text-sm mb-8 leading-relaxed">
                Empieza desde cero y personaliza cada detalle, desde el tamaño hasta los adornos interiores.
              </p>
              <button className="w-full py-3 rounded-full bg-[#C2D914] text-[#025940] font-semibold flex items-center justify-center gap-2 hover:bg-[#aebd10] transition-colors">
                Personalizar <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
