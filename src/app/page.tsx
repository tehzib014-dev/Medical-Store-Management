"use client";

import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  PlusCircle, 
  BarChart3, 
  Package, 
  Settings, 
  Search, 
  Bell, 
  User,
  Pill
} from "lucide-react";
import { SidebarItem } from "../components/SidebarItem";
import { DashboardOverview } from "../components/DashboardOverview";
import { AddProductsForm } from "../components/AddProductsForm";
import { SalesAnalysisView } from "../components/SalesAnalysisView";
import { InventoryView } from "../components/InventoryView";
import { Product } from "../types";

export default function MedicalDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Load products from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("medstore_inventory");
    if (saved) {
      try {
        setProducts(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse inventory", e);
      }
    }
  }, []);

  // Save products to localStorage on change
  useEffect(() => {
    localStorage.setItem("medstore_inventory", JSON.stringify(products));
  }, [products]);

  const handleAddProduct = (product: Product) => {
    if (editingProduct) {
      // Update existing
      setProducts(prev => prev.map(p => p.id === product.id ? product : p));
      setEditingProduct(null);
      setActiveTab("inventory");
    } else {
      // Add new
      setProducts(prev => [product, ...prev]);
    }
  };

  const handleDeleteProduct = (id: string) => {
    console.log("Deleting product with ID:", id);
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setActiveTab("add-products");
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <Pill size={24} />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
            MedStore
          </h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === "dashboard"} 
            onClick={() => { setActiveTab("dashboard"); setEditingProduct(null); }} 
          />
          <SidebarItem 
            icon={<PlusCircle size={20} />} 
            label="Add Products" 
            active={activeTab === "add-products"} 
            onClick={() => setActiveTab("add-products")} 
          />
          <SidebarItem 
            icon={<BarChart3 size={20} />} 
            label="Sales Analysis" 
            active={activeTab === "analysis"} 
            onClick={() => { setActiveTab("analysis"); setEditingProduct(null); }} 
          />
          <SidebarItem 
            icon={<Package size={20} />} 
            label="Inventory" 
            active={activeTab === "inventory"} 
            onClick={() => { setActiveTab("inventory"); setEditingProduct(null); }} 
          />
          <div className="pt-10 pb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            System
          </div>
          <SidebarItem 
            icon={<Settings size={20} />} 
            label="Settings" 
            active={activeTab === "settings"} 
            onClick={() => { setActiveTab("settings"); setEditingProduct(null); }} 
          />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-white">
              JD
            </div>
            <div>
              <p className="text-sm font-semibold">John Doe</p>
              <p className="text-xs text-slate-500 italic">Admin Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search medicines, orders, customers..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-slate-50 rounded-lg transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                <User size={18} className="text-slate-600" />
              </div>
              <span className="text-sm font-medium">Profile</span>
            </button>
          </div>
        </header>

        {/* Dashboard Views */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          {activeTab === "dashboard" && <DashboardOverview setActiveTab={setActiveTab} />}
          {activeTab === "add-products" && (
            <AddProductsForm 
              onAddProduct={handleAddProduct} 
              initialData={editingProduct} 
            />
          )}
          {activeTab === "analysis" && <SalesAnalysisView />}
          {activeTab === "inventory" && (
            <InventoryView 
              products={products} 
              onDeleteProduct={handleDeleteProduct} 
              onEditProduct={handleEditProduct} 
            />
          )}
        </div>
      </main>
    </div>
  );
}
