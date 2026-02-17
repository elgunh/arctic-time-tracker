"use client";

interface PeriodPickerProps {
  mode: "day" | "week" | "month";
  date: string;
  onModeChange: (mode: "day" | "week" | "month") => void;
  onDateChange: (date: string) => void;
}

const modes: { value: "day" | "week" | "month"; label: string }[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

export function PeriodPicker({ mode, date, onModeChange, onDateChange }: PeriodPickerProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex rounded-md border border-gray-200 bg-white">
        {modes.map((m) => (
          <button key={m.value} onClick={() => onModeChange(m.value)}
            className={`px-4 py-2 text-sm font-medium transition-colors first:rounded-l-md last:rounded-r-md ${
              mode === m.value ? "bg-blue-500 text-white" : "text-gray-600 hover:bg-gray-50"
            }`}>{m.label}</button>
        ))}
      </div>
      <input type={mode === "month" ? "month" : "date"}
        value={mode === "month" ? date.substring(0, 7) : date}
        onChange={(e) => { onDateChange(mode === "month" ? e.target.value + "-01" : e.target.value); }}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
    </div>
  );
}
