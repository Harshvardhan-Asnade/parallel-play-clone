import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Category {
  name: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
}

export const CategoryFilter = ({ 
  categories, 
  selectedCategory, 
  onCategorySelect 
}: CategoryFilterProps) => {
  return (
    <div className="mb-6">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <Button
            key={category.name}
            variant={selectedCategory === category.name ? "default" : "outline"}
            className="flex-shrink-0 gap-2"
            onClick={() => onCategorySelect(category.name)}
          >
            {category.name}
            {category.count > 0 && (
              <Badge variant="secondary" className="text-xs">
                {category.count}
              </Badge>
            )}
          </Button>
        ))}
      </div>
    </div>
  );
};