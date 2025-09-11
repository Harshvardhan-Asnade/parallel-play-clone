import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, Filter } from "lucide-react";

interface MonthSelectorProps {
  selectedMonth: string;
  onMonthSelect: (month: string) => void;
}

const months = [
  { short: "Sep", full: "September", year: "2025" },
  { short: "Oct", full: "October", year: "2025" },
  { short: "Nov", full: "November", year: "2025" },
  { short: "Dec", full: "December", year: "2025" },
];

export const MonthSelector = ({ selectedMonth, onMonthSelect }: MonthSelectorProps) => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <span className="font-medium">Select Month</span>
        </div>
        <Button variant="ghost" size="sm">
          <Filter className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="flex gap-3 overflow-x-auto pb-2">
        {months.map((month) => (
          <Button
            key={month.short}
            variant={selectedMonth === month.short ? "default" : "outline"}
            className="flex-shrink-0 flex-col h-auto py-3 px-4 min-w-[80px]"
            onClick={() => onMonthSelect(month.short)}
          >
            <span className="font-semibold">{month.short}</span>
            <span className="text-xs opacity-70">{month.year}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};