import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface FilterSidebarProps {
  selectedCategories: string[];
  selectedSources: string[];
  onCategoryChange: (categories: string[]) => void;
  onSourceChange: (sources: string[]) => void;
}

const categories = ["IA", "Tech", "Marketing", "Finance"];
const sources = ["Article", "YouTube", "Twitter", "RSS"];

export const FilterSidebar = ({
  selectedCategories,
  selectedSources,
  onCategoryChange,
  onSourceChange,
}: FilterSidebarProps) => {
  const handleCategoryToggle = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter((c) => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const handleSourceToggle = (source: string) => {
    if (selectedSources.includes(source)) {
      onSourceChange(selectedSources.filter((s) => s !== source));
    } else {
      onSourceChange([...selectedSources, source]);
    }
  };

  return (
    <Card className="w-64 p-5 h-fit sticky top-24 hidden lg:block">
      <div className="space-y-6">
        {/* Categories */}
        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-muted-foreground">
            Catégories
          </h3>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`cat-${category}`}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => handleCategoryToggle(category)}
                />
                <Label
                  htmlFor={`cat-${category}`}
                  className="text-sm cursor-pointer font-normal"
                >
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Source Types */}
        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-muted-foreground">
            Type de source
          </h3>
          <div className="space-y-3">
            {sources.map((source) => (
              <div key={source} className="flex items-center space-x-2">
                <Checkbox
                  id={`src-${source}`}
                  checked={selectedSources.includes(source)}
                  onCheckedChange={() => handleSourceToggle(source)}
                />
                <Label
                  htmlFor={`src-${source}`}
                  className="text-sm cursor-pointer font-normal"
                >
                  {source}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};
