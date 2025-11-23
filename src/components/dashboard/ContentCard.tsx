import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ExternalLink, FileText, Youtube, Twitter, Rss } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContentItem {
  id: string;
  title: string;
  url: string;
  summary: string;
  category: string;
  tags: string[];
  sourceType: string;
  date: string;
  source: string;
}

interface ContentCardProps {
  content: ContentItem;
}

const sourceIcons = {
  Article: FileText,
  YouTube: Youtube,
  Twitter: Twitter,
  RSS: Rss,
};

const categoryColors: Record<string, string> = {
  IA: "bg-primary/10 text-primary border-primary/20",
  Tech: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  Marketing: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  Finance: "bg-success/10 text-success border-success/20",
};

export const ContentCard = ({ content }: ContentCardProps) => {
  const SourceIcon = sourceIcons[content.sourceType as keyof typeof sourceIcons] || FileText;
  const categoryColor = categoryColors[content.category] || "bg-secondary";

  return (
    <Card className="p-5 hover:shadow-md transition-all duration-200 hover:bg-card-hover group">
      <div className="flex flex-col gap-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <SourceIcon className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{content.source}</span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">{content.date}</span>
            </div>
            <h3 className="font-semibold text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
              {content.title}
            </h3>
          </div>
          <Badge 
            variant="outline" 
            className={`${categoryColor} whitespace-nowrap`}
          >
            {content.category}
          </Badge>
        </div>

        {/* Summary */}
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {content.summary}
        </p>

        {/* Tags and Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t">
          <div className="flex flex-wrap gap-1.5">
            {content.tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="text-xs font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary hover:text-primary hover:bg-primary/10"
            asChild
          >
            <a href={content.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-1" />
              Voir
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
};
