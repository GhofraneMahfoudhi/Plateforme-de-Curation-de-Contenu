import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ContentCard } from "@/components/dashboard/ContentCard";
import { FilterSidebar } from "@/components/dashboard/FilterSidebar";
import Navigation from "@/components/Navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Download, Play } from "lucide-react";

interface Content {
  id: string;
  title: string;
  summary: string | null;
  category: string | null;
  tags: string[] | null;
  url: string;
  source_type: string;
  source_name: string | null;
  published_at: string | null;
  created_at: string;
}

const Dashboard = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [contents, setContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [collecting, setCollecting] = useState(false);

  useEffect(() => {
    fetchContents();
  }, []);

  const fetchContents = async () => {
    try {
      const { data, error } = await supabase
        .from("contents")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setContents(data || []);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredContent = contents.filter((item) => {
    const matchesSearch =
      searchQuery === "" ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.summary && item.summary.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.tags && item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesCategory = selectedCategories.length === 0 || (item.category && selectedCategories.includes(item.category));
    const matchesSource = selectedSources.length === 0 || selectedSources.includes(item.source_type);

    return matchesSearch && matchesCategory && matchesSource;
  });

  const handleStartCollection = async () => {
    setCollecting(true);
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("n8n_webhook_url")
        .eq("id", user.id)
        .single();

      if (profileError) throw profileError;

      if (!profile?.n8n_webhook_url) {
        toast({
          variant: "destructive",
          title: "Webhook URL not configured",
          description: "Please add your n8n webhook URL in Settings first.",
        });
        return;
      }

      // Fetch user sources to send to n8n
      const { data: sources, error: sourcesError } = await supabase
        .from("sources")
        .select("*")
        .eq("user_id", user.id)
        .eq("enabled", true);

      if (sourcesError) throw sourcesError;

      if (!sources || sources.length === 0) {
        toast({
          variant: "destructive",
          title: "No sources configured",
          description: "Please add and enable sources in the Sources page first.",
        });
        return;
      }

      const response = await fetch(profile.n8n_webhook_url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
        body: JSON.stringify({
          user_id: user.id,
          timestamp: new Date().toISOString(),
          action: "start_collection",
          sources: sources,
        }),
      });

      toast({
        title: "Collection started",
        description: `Triggered workflow with ${sources.length} sources.`,
      });

      setTimeout(() => fetchContents(), 5000);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } finally {
      setCollecting(false);
    }
  };

  const handleExport = () => {
    const csv = [
      ["Title", "Category", "Tags", "URL", "Source", "Date"],
      ...filteredContent.map((item) => [
        item.title,
        item.category || "",
        item.tags?.join("; ") || "",
        item.url,
        item.source_name || "",
        item.published_at || item.created_at,
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "content-export.csv";
    a.click();
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
        <header className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-primary">Content Dashboard</h1>
              <div className="flex gap-2">
                <Button onClick={handleStartCollection} disabled={collecting}>
                  <Play className="w-4 h-4 mr-2" />
                  {collecting ? "Collecting..." : "Start Collection"}
                </Button>
                <Button variant="outline" onClick={handleExport}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <FilterSidebar
              selectedCategories={selectedCategories}
              selectedSources={selectedSources}
              onCategoryChange={setSelectedCategories}
              onSourceChange={setSelectedSources}
            />

            <div className="space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search content..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {loading ? (
                <div className="text-center py-12">Loading...</div>
              ) : (
                <div className="space-y-4">
                  {filteredContent.map((item) => (
                    <ContentCard
                      key={item.id}
                      content={{
                        id: item.id,
                        title: item.title,
                        url: item.url,
                        summary: item.summary || "",
                        category: item.category || "",
                        tags: item.tags || [],
                        sourceType: item.source_type,
                        date: item.published_at || item.created_at,
                        source: item.source_name || "",
                      }}
                    />
                  ))}
                </div>
              )}

              {!loading && filteredContent.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  {contents.length === 0
                    ? "No content collected yet. Add sources and start collection to begin."
                    : "No content found matching your filters."}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Dashboard;
