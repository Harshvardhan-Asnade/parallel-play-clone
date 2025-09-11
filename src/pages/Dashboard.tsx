import { useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Settings, 
  Plus, 
  Mic, 
  Calendar,
  Coffee,
  Home,
  Briefcase,
  MoreHorizontal
} from "lucide-react";
import { ExpenseItem } from "@/components/ExpenseItem";
import { MonthSelector } from "@/components/MonthSelector";
import { CategoryFilter } from "@/components/CategoryFilter";
import { AddExpenseDialog } from "@/components/AddExpenseDialog";

const mockExpenses = [
  {
    id: 1,
    description: "Cold Coffee",
    amount: 20.00,
    category: "Food",
    date: "2025-09-11",
    icon: Coffee,
  },
  {
    id: 2,
    description: "10 packet 2rs each Coffee packet",
    amount: 20.00,
    category: "Food", 
    date: "2025-09-10",
    icon: Coffee,
  },
  {
    id: 3,
    description: "1 kg Banana",
    amount: 40.00,
    category: "Food",
    date: "2025-09-10", 
    icon: Coffee,
  },
];

const Dashboard = () => {
  const [selectedMonth, setSelectedMonth] = useState("Sep");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);

  const totalExpenses = mockExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budget = 200.00;
  const budgetUsed = (totalExpenses / budget) * 100;
  const budgetLeft = budget - totalExpenses;

  const categories = [
    { name: "All", count: 3 },
    { name: "Food", count: 3 },
    { name: "Accommodation", count: 0 },
    { name: "Business", count: 0 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-4 py-6 bg-card border-b">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold">Ahlan Harsh asande 👋</h1>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            <Link to="/settings">
              <Settings className="w-5 h-5" />
            </Link>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs">🇮🇳</span>
            <span className="text-sm font-medium">INR</span>
          </div>
          <Badge variant="secondary" className="text-xs">FREE</Badge>
          <Badge variant="outline" className="text-xs">0/7 🎤</Badge>
        </div>
      </div>

      {/* Expense Summary Card */}
      <div className="p-4">
        <Card className="p-6 mb-6">
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-2">My expenses in {selectedMonth}ember</p>
            <p className="text-4xl font-bold">₹{totalExpenses.toFixed(2)}</p>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Budget</span>
              <span className="text-sm font-medium">₹{budget.toFixed(2)}</span>
            </div>
            
            <Progress value={budgetUsed} className="h-2" />
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-success font-medium">On Track</span>
              <span className="text-sm text-success font-medium">+₹{budgetLeft.toFixed(2)} left</span>
            </div>
          </div>
        </Card>

        {/* Month Navigation */}
        <MonthSelector 
          selectedMonth={selectedMonth}
          onMonthSelect={setSelectedMonth}
        />

        {/* Category Filters */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />

        {/* Recent Expenses */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Expenses</h3>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setIsAddExpenseOpen(true)}
            className="text-primary hover:text-primary"
          >
            Add Expense <Plus className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="space-y-2 mb-20">
          {mockExpenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} />
          ))}
        </div>
      </div>

      {/* Floating Voice Button */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2">
        <Button 
          size="icon"
          className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg"
        >
          <Mic className="w-6 h-6" />
        </Button>
      </div>

      <AddExpenseDialog 
        open={isAddExpenseOpen}
        onOpenChange={setIsAddExpenseOpen}
      />
    </div>
  );
};

export default Dashboard;