import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Search, Plus, Filter, Download, RefreshCw } from "lucide-react";
import { ContentCard } from "@/components/dashboard/ContentCard";
import { FilterSidebar } from "@/components/dashboard/FilterSidebar";

// Mock data structure for content items
const mockContent = [
  {
    id: "1",
    title: "The Future of AI in Content Creation",
    url: "https://example.com/ai-content",
    summary: "Artificial intelligence is revolutionizing how we create and curate content. This article explores the latest developments in GPT-4, content generation, and automated curation systems that are changing the digital landscape.",
    category: "IA",
    tags: ["AI", "GPT", "Content", "Automation"],
    sourceType: "Article",
    date: "2024-01-15",
    source: "Tech Blog"
  },
  {
    id: "2",
    title: "Marketing Automation Best Practices 2024",
    url: "https://example.com/marketing-auto",
    summary: "Learn the most effective marketing automation strategies for 2024. From email campaigns to social media scheduling, discover how to streamline your marketing efforts and maximize ROI with modern tools.",
    category: "Marketing",
    tags: ["Marketing", "Automation", "Strategy", "ROI"],
    sourceType: "YouTube",
    date: "2024-01-14",
    source: "Marketing Pro Channel"
  },
  {
    id: "3",
    title: "Web3 and Blockchain Technology Explained",
    url: "https://example.com/web3",
    summary: "A comprehensive guide to understanding Web3, blockchain technology, and decentralized applications. Explore how these technologies are reshaping the internet and creating new opportunities for developers.",
    category: "Tech",
    tags: ["Web3", "Blockchain", "Crypto", "Development"],
    sourceType: "Article",
    date: "2024-01-13",
    source: "Dev Weekly"
  },
  {
    id: "4",
    title: "Financial Planning for Startups",
    url: "https://example.com/finance-startup",
    summary: "Essential financial planning strategies every startup founder should know. From budgeting to fundraising, learn how to manage your startup's finances effectively and avoid common pitfalls.",
    category: "Finance",
    tags: ["Finance", "Startups", "Planning", "Investment"],
    sourceType: "RSS",
    date: "2024-01-12",
    source: "Startup Finance Blog"
  },
  {
    id: "5",
    title: "Latest Trends in UI/UX Design",
    url: "https://example.com/uiux-trends",
    summary: "Discover the hottest UI/UX design trends of 2024. From minimalist interfaces to immersive experiences, explore what's shaping the future of digital design and user experience.",
    category: "Tech",
    tags: ["Design", "UI/UX", "Trends", "Web"],
    sourceType: "Twitter",
    date: "2024-01-11",
    source: "@designmaster"
  },
  {
    id: "6",
    title: "AI-Powered Analytics Tools Review",
    url: "https://example.com/ai-analytics",
    summary: "A detailed review of the top AI-powered analytics tools for 2024. Compare features, pricing, and capabilities to find the perfect solution for data-driven decision making in your organization.",
    category: "IA",
    tags: ["Analytics", "AI", "Tools", "Data"],
    sourceType: "Article",
    date: "2024-01-10",
    source: "Tech Reviews"
  }
];

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(true);

  const filteredContent = mockContent.filter(item => {
    const matchesSearch = searchQuery === "" || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategories.length === 0 || 
      selectedCategories.includes(item.category);
    
    const matchesSource = selectedSources.length === 0 || 
      selectedSources.includes(item.sourceType);

    return matchesSearch && matchesCategory && matchesSource;
  });

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Veille
            </h1>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              {filteredContent.length} contenus
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle source
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-6 px-4">
        {/* Search and Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher par titre, tags ou contenu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex-1 sm:flex-none"
            >
              <Filter className="mr-2 h-4 w-4" />
              Filtres
            </Button>
            <Button variant="outline" size="icon" title="Actualiser">
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          {showFilters && (
            <FilterSidebar
              selectedCategories={selectedCategories}
              selectedSources={selectedSources}
              onCategoryChange={setSelectedCategories}
              onSourceChange={setSelectedSources}
            />
          )}

          {/* Content Grid */}
          <div className="flex-1">
            {filteredContent.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground mb-4">
                  Aucun contenu trouvé
                </p>
                <Button variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter une source
                </Button>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredContent.map((item) => (
                  <ContentCard key={item.id} content={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
