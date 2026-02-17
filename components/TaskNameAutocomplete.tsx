"use client";

import { useState, useRef, useEffect } from "react";
import { useTaskNameSuggestions } from "@/hooks/useTaskNameSuggestions";

interface TaskNameAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function TaskNameAutocomplete({ value, onChange, placeholder = "What are you working on?", className = "" }: TaskNameAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { data: suggestions = [] } = useTaskNameSuggestions(debouncedQuery);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(value), 300);
    return () => clearTimeout(timer);
  }, [value]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <input type="text" value={value}
        onChange={(e) => { onChange(e.target.value); setIsOpen(true); }}
        onFocus={() => { if (value.length > 0) setIsOpen(true); }}
        placeholder={placeholder}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
      {isOpen && suggestions.length > 0 && (
        <ul className="absolute z-20 mt-1 max-h-48 w-full overflow-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg">
          {suggestions.map((name, idx) => (
            <li key={idx} className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
              onMouseDown={() => { onChange(name); setIsOpen(false); }}>
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
