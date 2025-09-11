import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  TrendingUp, 
  Settings, 
  Plus, 
  Mic, 
  Calendar,
  Coffee,
  Home,
  Briefcase,
  MoreHorizontal,
  Loader2
} from "lucide-react";
import { ExpenseItem } from "@/components/ExpenseItem";
import { MonthSelector } from "@/components/MonthSelector";
import { CategoryFilter } from "@/components/CategoryFilter";
import { AddExpenseDialog } from "@/components/AddExpenseDialog";

interface Expense {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  created_at?: string;
}

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [selectedMonth, setSelectedMonth] = useState("Sep");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  // Redirect to auth if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  // Fetch expenses from Supabase
  const fetchExpenses = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("expenses")
        .select("*")
        .eq("user_id", user.id)
        .order("date", { ascending: false });

      if (error) {
        toast({
          title: "Error fetching expenses",
          description: error.message,
          variant: "destructive",
        });
      } else {
        setExpenses(data || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch expenses",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchExpenses();
    }
  }, [user]);

  const handleExpenseAdded = () => {
    fetchExpenses(); // Refresh the expenses list
  };

  const filteredExpenses = expenses.filter(expense => {
    if (selectedCategory === "All") return true;
    return expense.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budget = 2000.00;
  const budgetUsed = (totalExpenses / budget) * 100;
  const budgetLeft = budget - totalExpenses;

  const getCategoryCounts = () => {
    const counts = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return [
      { name: "All", count: expenses.length },
      { name: "Food", count: counts.Food || 0 },
      { name: "Accommodation", count: counts.Accommodation || 0 },
      { name: "Business", count: counts.Business || 0 },
    ];
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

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
          categories={getCategoryCounts()}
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
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : filteredExpenses.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No expenses found. Add your first expense!
            </div>
          ) : (
            filteredExpenses.map((expense) => (
              <ExpenseItem 
                key={expense.id} 
                expense={{
                  ...expense,
                  id: parseInt(expense.id),
                  icon: Coffee
                }} 
              />
            ))
          )}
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
          onExpenseAdded={handleExpenseAdded}
        />
    </div>
  );
};

export default Dashboard;