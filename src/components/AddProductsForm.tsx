"use client";

import React, { useState, useEffect } from "react";
import { Product } from "../types";

interface AddProductsFormProps {
  onAddProduct: (product: Product) => void;
  initialData?: Product | null;
}

export function AddProductsForm({ onAddProduct, initialData }: AddProductsFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    category: "Antibiotics",
    manufacturer: "",
    expiryDate: "",
    purchasePrice: "",
    sellingPrice: "",
    stock: "",
    unitType: "Tablets",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        category: initialData.category,
        manufacturer: initialData.manufacturer,
        expiryDate: initialData.expiryDate,
        purchasePrice: initialData.purchasePrice.toString(),
        sellingPrice: initialData.sellingPrice.toString(),
        stock: initialData.stock.toString(),
        unitType: initialData.unitType,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.purchasePrice || !formData.sellingPrice || !formData.stock) {
      alert("Please fill in all required fields.");
      return;
    }

    const updatedProduct: Product = {
      id: initialData ? initialData.id : Math.random().toString(36).substr(2, 9),
      name: formData.name,
      category: formData.category,
      manufacturer: formData.manufacturer,
      expiryDate: formData.expiryDate,
      purchasePrice: parseFloat(formData.purchasePrice),
      sellingPrice: parseFloat(formData.sellingPrice),
      stock: parseInt(formData.stock),
      unitType: formData.unitType,
    };

    onAddProduct(updatedProduct);
    if (!initialData) handleReset();
    alert(initialData ? "Product updated successfully!" : "Product added successfully!");
  };

  const handleReset = () => {
    setFormData({
      name: "",
      category: "Antibiotics",
      manufacturer: "",
      expiryDate: "",
      purchasePrice: "",
      sellingPrice: "",
      stock: "",
      unitType: "Tablets",
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          {initialData ? "Edit Product" : "Add New Product"}
        </h2>
        <p className="text-slate-500 mt-1">
          {initialData ? "Modify existing medicine details." : "Register new medicine or medical equipment to your inventory."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Product Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Paracetamol 500mg" 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Category</label>
            <select 
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            >
              <option>Antibiotics</option>
              <option>Pain Relief</option>
              <option>Vitamins</option>
              <option>First Aid</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Manufacturer</label>
            <input 
              type="text" 
              name="manufacturer"
              value={formData.manufacturer}
              onChange={handleChange}
              placeholder="e.g. Pfizer Inc." 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Expiry Date</label>
            <input 
              type="date" 
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Purchase Price ($)</label>
            <input 
              type="number" 
              name="purchasePrice"
              value={formData.purchasePrice}
              onChange={handleChange}
              placeholder="0.00" 
              step="0.01"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Selling Price ($)</label>
            <input 
              type="number" 
              name="sellingPrice"
              value={formData.sellingPrice}
              onChange={handleChange}
              placeholder="0.00" 
              step="0.01"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Initial Stock</label>
            <input 
              type="number" 
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="100" 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Unit Type</label>
            <select 
              name="unitType"
              value={formData.unitType}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            >
              <option>Tablets</option>
              <option>Capsules</option>
              <option>Syrup (Bottle)</option>
              <option>Injections</option>
            </select>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex gap-4">
          <button 
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 transition-all active:scale-95"
          >
            {initialData ? "Update Product" : "Save Product"}
          </button>
          <button 
            type="button"
            onClick={handleReset}
            className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-4 rounded-2xl transition-all active:scale-95"
          >
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
}
