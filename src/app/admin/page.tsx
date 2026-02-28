import { UserButton } from "@clerk/nextjs";
import { DollarSign, MapPin, Truck, CheckCircle, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      {/* Top Navbar */}
      <nav className="bg-[#025940] text-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight text-[#C2D914]">
            Dulces Sivar <span className="text-white font-normal text-sm ml-2">Panel de Administración</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Administrador</span>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { tag: "Ingresos", amt: "$4,250", val: "+12%", ico: DollarSign },
            { tag: "Cajas Entregadas", amt: "45", val: "+1", ico: CheckCircle },
            { tag: "En Ruta", amt: "12", val: "N/A", ico: Truck },
            { tag: "Conversión", amt: "8.4%", val: "+0.4%", ico: TrendingUp },
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <span className="text-gray-500 font-medium text-sm">{item.tag}</span>
                <item.ico className="text-[#21BF92] w-5 h-5" />
              </div>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold text-[#025940]">{item.amt}</span>
                <span className="text-xs font-semibold text-[#21BF92] bg-[#21BF92]/10 px-2 py-1 rounded-full">{item.val}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-semibold text-[#025940] mb-6">Órdenes Activas</h2>
              
              <div className="space-y-4">
                {[
                  { id: "SV-4029", client: "Ana Martínez", status: "En preparación", date: "Hoy, 10:30 AM", type: "Premium Box" },
                  { id: "SV-4030", client: "Carlos Fuentes", status: "Listo para envío", date: "Mañana, 09:00 AM", type: "Wood Box / Láser" },
                  { id: "SV-4031", client: "Boda Rodríguez", status: "Revisando pago", date: "15 Oct", type: "15 Canastas VIP" }
                ].map((order, i) => (
                  <div key={i} className="flex flex-col sm:flex-row justify-between items-center bg-[#F2F2F2]/50 p-4 rounded-2xl border border-gray-100 hover:border-[#21BF92]/30 transition-colors">
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-[#025940] text-xs shrink-0">
                        {order.id.split('-')[1]}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{order.client}</h4>
                        <p className="text-xs text-gray-500">{order.type}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end w-full sm:w-auto mt-4 sm:mt-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold mb-1 ${
                        order.status.includes('preparación') ? 'bg-[#F29422]/10 text-[#F29422]' : 
                        order.status.includes('pago') ? 'bg-gray-100 text-gray-600' : 'bg-[#21BF92]/10 text-[#21BF92]'
                      }`}>
                        {order.status}
                      </span>
                      <span className="text-xs text-gray-400">{order.date}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 text-sm font-semibold text-[#025940] hover:bg-gray-50 rounded-xl transition">
                Ver todas las órdenes
              </button>
            </div>
          </div>

          {/* Logistics */}
          <div className="space-y-6">
            <div className="bg-[#025940] text-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MapPin className="text-[#C2D914]" /> Coordinar Entregas
              </h3>
              
              <div className="space-y-4 relative">
                 <div className="absolute left-3 top-2 bottom-0 w-0.5 bg-white/20"></div>
                 
                 {[
                   { l: "San Salvador, Col. Escalón", t: "12:00 PM" },
                   { l: "Santa Tecla, Centro", t: "03:30 PM" },
                   { l: "Antiguo Cuscatlán", t: "05:00 PM" }
                 ].map((loc, i) => (
                   <div key={i} className="pl-10 relative">
                     <div className="w-3 h-3 absolute left-[10.5px] top-[6px] rounded-full bg-[#C2D914] ring-4 ring-[#025940]"></div>
                     <p className="font-semibold">{loc.l}</p>
                     <p className="text-xs text-white/60 mb-4">{loc.t}</p>
                   </div>
                 ))}
              </div>
              
              <button className="w-full py-3 bg-white text-[#025940] font-semibold mt-6 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
                Ver Mapa de Rutas
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
