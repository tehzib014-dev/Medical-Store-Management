import React from "react";
import { PlusCircle, DollarSign, ShoppingCart, Package, TrendingUp, Pill } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { StatCard } from "./StatCard";
import { salesData } from "../constants/mockData";

interface DashboardOverviewProps {
  setActiveTab: (tab: string) => void;
}

export function DashboardOverview({ setActiveTab }: DashboardOverviewProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Welcome back, John 👋</h2>
          <p className="text-slate-500 mt-1">Here's what's happening in your store today.</p>
        </div>
        <button 
          onClick={() => setActiveTab("add-products")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all active:scale-95"
        >
          <PlusCircle size={20} />
          New Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value="$24,560" 
          change="+12.5%" 
          icon={<DollarSign size={24} className="text-blue-600" />} 
          color="bg-blue-50"
        />
        <StatCard 
          title="Orders Today" 
          value="84" 
          change="+8.2%" 
          icon={<ShoppingCart size={24} className="text-purple-600" />} 
          color="bg-purple-50"
        />
        <StatCard 
          title="Products Sold" 
          value="1,240" 
          change="-2.4%" 
          icon={<Package size={24} className="text-amber-600" />} 
          color="bg-amber-50"
        />
        <StatCard 
          title="Growth Rate" 
          value="18.2%" 
          change="+4.3%" 
          icon={<TrendingUp size={24} className="text-emerald-600" />} 
          color="bg-emerald-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">Sales Overview</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-semibold focus:outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#2563eb', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Sales</h3>
          <div className="space-y-5">
            {[
              { id: 1, name: "Paracetamol 500mg", customer: "Sarah Smith", price: "$12.50", time: "2 mins ago" },
              { id: 2, name: "Amoxicillin Caps", customer: "Mike Johnson", price: "$45.00", time: "15 mins ago" },
              { id: 3, name: "Cough Syrup", customer: "David Wilson", price: "$8.20", time: "45 mins ago" },
              { id: 4, name: "Vitamin C Tabs", customer: "Emma Brown", price: "$22.00", time: "1 hr ago" },
              { id: 5, name: "Aspirin 81mg", customer: "James Lee", price: "$5.50", time: "2 hrs ago" },
            ].map((sale) => (
              <div key={sale.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                    <Pill size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{sale.name}</p>
                    <p className="text-xs text-slate-500">{sale.customer}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-800">{sale.price}</p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase">{sale.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
            View All Sales
          </button>
        </div>
      </div>
    </div>
  );
}
