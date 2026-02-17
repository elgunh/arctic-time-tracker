"use client";

import { useState, useEffect } from "react";
import { Plus, Check, X } from "lucide-react";

interface ProjectFormProps {
  mode: "create" | "edit";
  initialName?: string;
  initialColor?: string;
  onSubmit: (data: { name: string; color: string }) => void;
  onCancel?: () => void;
  isPending?: boolean;
}

const DEFAULT_COLORS = ["#22c55e","#3b82f6","#f59e0b","#ef4444","#8b5cf6","#ec4899","#14b8a6","#f97316","#6366f1","#06b6d4"];

export function ProjectForm({ mode, initialName = "", initialColor = "#22c55e", onSubmit, onCancel, isPending = false }: ProjectFormProps) {
  const [name, setName] = useState(initialName);
  const [color, setColor] = useState(initialColor);
  const [error, setError] = useState("");

  useEffect(() => { setName(initialName); setColor(initialColor); }, [initialName, initialColor]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) { setError("Project name is required"); return; }
    if (!/^#[0-9a-fA-F]{6}$/.test(color)) { setError("Invalid color format"); return; }
    onSubmit({ name: name.trim(), color });
    if (mode === "create") { setName(""); setColor("#22c55e"); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-600 mb-1">Project name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Project name"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Color</label>
          <div className="flex items-center gap-2">
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-9 w-9 cursor-pointer rounded border border-gray-300" />
            <div className="flex gap-1">
              {DEFAULT_COLORS.map((c) => (
                <button key={c} type="button" onClick={() => setColor(c)}
                  className={`h-6 w-6 rounded-full border-2 transition-transform ${color === c ? "border-gray-800 scale-110" : "border-transparent hover:scale-105"}`}
                  style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button type="submit" disabled={isPending}
            className="flex items-center gap-1.5 rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-50">
            {mode === "create" ? (<><Plus className="h-4 w-4" /> Add</>) : (<><Check className="h-4 w-4" /> Save</>)}
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel}
              className="flex items-center gap-1.5 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              <X className="h-4 w-4" /> Cancel
            </button>
          )}
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}
