import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { salesData } from "../constants/mockData";

export function SalesAnalysisView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Sales Analysis</h2>
          <p className="text-slate-500 mt-1">Detailed breakdown of your store's performance.</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-slate-200">
          <button className="px-4 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-sm font-bold">Daily</button>
          <button className="px-4 py-1.5 rounded-lg text-slate-500 text-sm font-medium hover:text-slate-800">Weekly</button>
          <button className="px-4 py-1.5 rounded-lg text-slate-500 text-sm font-medium hover:text-slate-800">Monthly</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Revenue Trend</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#2563eb', fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={4} dot={{ r: 6, fill: '#2563eb', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Sales Distribution</h3>
          <div className="flex-1 flex flex-col justify-center space-y-6">
            {[
              { label: "Antibiotics", percentage: 45, color: "bg-blue-500" },
              { label: "Pain Relief", percentage: 30, color: "bg-purple-500" },
              { label: "Vitamins", percentage: 15, color: "bg-amber-500" },
              { label: "Others", percentage: 10, color: "bg-slate-400" },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold text-slate-600">{item.label}</span>
                  <span className="font-bold text-slate-800">{item.percentage}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color} rounded-full transition-all duration-1000`} 
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500 font-medium">Most Sold Category</p>
              <p className="text-lg font-bold text-blue-600">Antibiotics</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 font-medium">Total Volume</p>
              <p className="text-lg font-bold text-slate-800">12,450 Units</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
