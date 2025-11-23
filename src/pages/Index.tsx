import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Zap, Database, BarChart, RefreshCw, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: RefreshCw,
      title: "Collecte automatisée",
      description: "Agrégation de contenu depuis articles, vidéos YouTube, Twitter, et flux RSS"
    },
    {
      icon: Sparkles,
      title: "Résumés IA",
      description: "Synthèses automatiques de 200 mots générées par GPT pour chaque contenu"
    },
    {
      icon: BarChart,
      title: "Catégorisation intelligente",
      description: "Organisation automatique par thème : Tech, IA, Finance, Marketing..."
    },
    {
      icon: Database,
      title: "Base de données centralisée",
      description: "Stockage structuré de tous vos contenus avec tags et métadonnées"
    },
    {
      icon: Zap,
      title: "Filtres avancés",
      description: "Recherche par catégorie, tags, source, mots-clés et période"
    },
    {
      icon: Download,
      title: "Export & Synchronisation",
      description: "Export CSV/JSON et synchronisation automatique avec Notion"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Veille
            </h1>
            <Badge variant="secondary" className="hidden sm:inline-flex">Beta</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/dashboard")}>
              Dashboard
            </Button>
            <Button onClick={() => navigate("/auth")}>Sign In</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container px-4 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-4" variant="secondary">
            Plateforme de Curation de Contenu
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            La veille intelligente,
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              automatisée.
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Collectez, analysez et organisez automatiquement le contenu web qui vous intéresse.
            Résumés par IA, catégorisation intelligente, et export instantané.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg" onClick={() => navigate("/auth")}>
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg" onClick={() => navigate("/dashboard")}>
              View Dashboard
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container px-4 py-20 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Tout ce dont vous avez besoin
            </h3>
            <p className="text-lg text-muted-foreground">
              Une plateforme complète pour automatiser votre veille informationnelle
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                <div className="rounded-lg w-12 h-12 bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-4 py-20">
        <Card className="mx-auto max-w-4xl p-10 md:p-16 text-center bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à automatiser votre veille ?
          </h3>
          <p className="text-lg text-muted-foreground mb-8">
            Rejoignez les créateurs, étudiants et équipes qui économisent des heures chaque semaine
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate("/auth")}>
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/dashboard")}>
              View Demo
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Veille. La plateforme de curation intelligente.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Documentation</a>
              <a href="#" className="hover:text-foreground transition-colors">Support</a>
              <a href="#" className="hover:text-foreground transition-colors">Confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
