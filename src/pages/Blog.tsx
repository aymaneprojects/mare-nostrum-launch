import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Search, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import photoFond from "@/assets/francophonie-scientifique.jpg";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import { useBlogArticles, BlogArticle } from "@/hooks/useBlogArticles";

const ARTICLES_PER_PAGE = 9;

// Fonction pour nettoyer l'excerpt des balises HTML/markdown
const cleanExcerpt = (excerpt: string): string => {
  return excerpt
    .replace(/```html\s*/gi, '')
    .replace(/```\s*/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

// Optimiser les URLs d'images Unsplash pour le web
const optimizeImageUrl = (url: string, width = 600): string => {
  if (!url) return url;
  if (url.includes('unsplash.com')) {
    const baseUrl = url.split('?')[0];
    return `${baseUrl}?w=${width}&q=75&auto=format&fit=crop`;
  }
  return url;
};

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const { data: articles = [], isLoading, error } = useBlogArticles();

  // Filtrer les articles selon la recherche et la catégorie
  const filteredArticles = useMemo(() => {
    return articles.filter((article: BlogArticle) => {
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [articles, searchQuery, selectedCategory]);

  // Pagination
  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
  const paginatedArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
    return filteredArticles.slice(startIndex, startIndex + ARTICLES_PER_PAGE);
  }, [filteredArticles, currentPage]);

  // Reset page when filters change
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  // Article à la une : le premier de la page 1, sans recherche ni filtre.
  const featured = currentPage === 1 && !searchQuery && !selectedCategory ? paginatedArticles[0] : undefined;
  const gridArticles = featured ? paginatedArticles.slice(1) : paginatedArticles;

  const categories = Array.from(new Set(articles.map((a: BlogArticle) => a.category)));

  const rangee = useRef<HTMLDivElement>(null);
  const [defil, setDefil] = useState({ gauche: false, droite: false });
  const majDefil = useCallback(() => {
    const el = rangee.current;
    if (!el) return;
    setDefil({ gauche: el.scrollLeft > 4, droite: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    majDefil();
    window.addEventListener("resize", majDefil);
    return () => window.removeEventListener("resize", majDefil);
  }, [majDefil, categories.length]);
  const defiler = (sens: number) => rangee.current?.scrollBy({ left: sens * 320 });

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        title="Blog création d'entreprise et entrepreneuriat | Mare Nostrum"
        description="Guides pratiques sur la création d'entreprise, le financement, le business plan et le pitch. Ressources pour entrepreneurs à Toulouse et en Afrique."
        keywords="blog entrepreneuriat, entrepreneuriat etudiant, creer entreprise etudiant, statut juridique entrepreneur, financement projet etudiant, business plan, conseils entrepreneur, entrepreneuriat toulouse, entrepreneuriat afrique, mare nostrum blog"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": "https://www.marenostrum.tech/blog",
          "name": "Blog Entrepreneuriat Mare Nostrum",
          "description": "Guides pratiques et ressources pour entrepreneurs en France et en Afrique francophone",
          "url": "https://www.marenostrum.tech/blog",
          "inLanguage": "fr-FR",
          "publisher": {
            "@type": "Organization",
            "@id": "https://www.marenostrum.tech/#organization",
            "name": "Mare Nostrum"
          }
        }}
      />
      <Header />
      <main id="contenu" className="flex-1">

      <PageHero
        title="Blog Entrepreneuriat"
        subtitle="Guides pratiques et ressources pour réussir votre aventure entrepreneuriale"
        eyebrow="Ressources · Stratégie · Impact"
        fond={photoFond}
      />

      {/* Recherche + filtres : une seule ligne d'onglets défilants, recherche à droite (Vercel / Stripe) */}
      <section className="border-b border-border">
        <div className="mn-cadre flex flex-col-reverse gap-3 py-3 lg:flex-row lg:items-center lg:gap-6">
          <div className="relative min-w-0 flex-1">
            {defil.gauche && (
              <button type="button" aria-label="Catégories précédentes" onClick={() => defiler(-1)}
                className="absolute left-0 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-background text-foreground shadow-[0_0_0_1px_hsl(var(--mn-voile)/0.14),0_0_24px_16px_hsl(var(--background))] hover:text-turquoise md:flex">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {defil.droite && (
              <button type="button" aria-label="Catégories suivantes" onClick={() => defiler(1)}
                className="absolute right-0 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-background text-foreground shadow-[0_0_0_1px_hsl(var(--mn-voile)/0.14),0_0_24px_16px_hsl(var(--background))] hover:text-turquoise md:flex">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <div ref={rangee} onScroll={majDefil} className="flex gap-1 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Catégories">
              <button
                type="button"
                aria-pressed={selectedCategory === null}
                className={cn("shrink-0 h-9 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", selectedCategory === null ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground hover:bg-[hsl(var(--mn-voile)/0.06)]")}
                onClick={() => handleCategoryChange(null)}
              >
                Tous les articles
              </button>
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  aria-pressed={selectedCategory === category}
                  className={cn("shrink-0 h-9 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", selectedCategory === category ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground hover:bg-[hsl(var(--mn-voile)/0.06)]")}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="relative w-full lg:w-72 shrink-0">
            <Search aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60" />
            <Input
              type="search"
              aria-label="Rechercher un article"
              placeholder="Rechercher un article..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10 h-10 rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Liste des articles : grande carte à la une, puis grille */}
      <section className="mn-section-serree">
        <div className="mn-cadre">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="mn-panneau overflow-hidden animate-pulse motion-reduce:animate-none">
                  <div className="h-48 bg-[hsl(var(--mn-voile)/0.06)]" />
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-[hsl(var(--mn-voile)/0.06)] rounded w-3/4" />
                    <div className="space-y-2">
                      <div className="h-4 bg-[hsl(var(--mn-voile)/0.06)] rounded" />
                      <div className="h-4 bg-[hsl(var(--mn-voile)/0.06)] rounded w-5/6" />
                    </div>
                    <div className="flex justify-between">
                      <div className="h-4 bg-[hsl(var(--mn-voile)/0.06)] rounded w-20" />
                      <div className="h-4 bg-[hsl(var(--mn-voile)/0.06)] rounded w-24" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-lg text-destructive">
                Une erreur est survenue lors du chargement des articles.
              </p>
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-foreground/70">
                {articles.length === 0 
                  ? "Aucun article disponible pour le moment."
                  : "Aucun article trouvé pour votre recherche."}
              </p>
            </div>
          ) : (
            <>
              {featured && (
                <Link
                  to={`/blog/${featured.slug}`}
                  className="mn-bento mn-spot group grid overflow-hidden lg:grid-cols-[7fr_5fr] mb-5"
                  aria-label={`Lire l'article : ${featured.title}`}
                  data-r
                >
                  <div className="relative min-h-[240px] overflow-hidden bg-[hsl(var(--mn-voile)/0.04)] lg:min-h-[420px]">
                    <img
                      src={optimizeImageUrl(featured.image, 1000)}
                      alt={featured.title}
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <Badge className="absolute top-4 left-4">
                      {featured.category}
                    </Badge>
                  </div>
                  <div className="flex flex-col p-6 md:p-10">
                    <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground mb-4 line-clamp-4">
                      {featured.title}
                    </h2>
                    <p className="text-foreground/70 text-base md:text-lg leading-relaxed mb-8 line-clamp-4">
                      {cleanExcerpt(featured.excerpt)}
                    </p>
                    <div className="mt-auto flex items-end justify-between gap-4">
                      <div className="flex flex-col gap-1.5 text-sm text-foreground/60">
                        <span className="flex items-center gap-2"><User className="h-4 w-4" aria-hidden="true" />{featured.author}</span>
                        <span className="flex items-center gap-2"><Calendar className="h-4 w-4" aria-hidden="true" />{new Date(featured.published_at).toLocaleDateString('fr-FR')}</span>
                      </div>
                      <span className="inline-flex items-center gap-3 font-medium text-foreground">
                        Lire l'article
                        <span className="mn-fleche-ronde" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {gridArticles.map((article: BlogArticle) => (
                  <Link
                    key={article.id}
                    to={`/blog/${article.slug}`}
                    className="mn-bento mn-spot group flex flex-col overflow-hidden"
                    aria-label={`Lire l'article : ${article.title}`}
                    data-r
                  >
                    <div className="relative h-48 overflow-hidden bg-[hsl(var(--mn-voile)/0.04)]">
                      <img
                        src={optimizeImageUrl(article.image, 600)}
                        alt={article.title}
                        loading="lazy"
                        decoding="async"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transition-none"
                      />
                      <Badge className="absolute top-4 left-4">
                        {article.category}
                      </Badge>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="text-xl font-bold tracking-tight text-foreground mb-3 line-clamp-2">
                        {article.title}
                      </h2>
                      <p className="text-foreground/70 mb-6 line-clamp-3">
                        {cleanExcerpt(article.excerpt)}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-4 text-sm text-foreground/60">
                        <div className="flex flex-col gap-1">
                          <span className="flex items-center gap-2"><User className="h-4 w-4" aria-hidden="true" />{article.author}</span>
                          <span className="flex items-center gap-2"><Calendar className="h-4 w-4" aria-hidden="true" />{new Date(article.published_at).toLocaleDateString('fr-FR')}</span>
                        </div>
                        <span className="inline-flex items-center gap-3 font-medium text-foreground">
                          Lire l'article
                          <span className="mn-fleche-ronde" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <Button
                    variant="verre"
                    size="icon"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    aria-label="Page précédente"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex items-center gap-1">
                    {/* Fenêtre de pages (comme Stripe / GitHub) : première, dernière et voisines
                        de la page courante ; les autres sont résumées par « … » pour tenir sur un téléphone. */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter((page) => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                      .flatMap((page, i, liste) => (i > 0 && page - liste[i - 1] > 1 ? [-page, page] : [page]))
                      .map((page) => page < 0 ? (
                      <span key={`ellipse${page}`} aria-hidden="true" className="w-6 text-center text-foreground/75">…</span>
                    ) : (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "verre"}
                        size="icon"
                        onClick={() => setCurrentPage(page)}
                        aria-current={currentPage === page ? "page" : undefined}
                        aria-label={`Page ${page}`}
                        className="w-11 h-11"
                      >
                        {page}
                      </Button>
                    ))}
                  </div>
                  
                  <Button
                    variant="verre"
                    size="icon"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    aria-label="Page suivante"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}

              {/* Compteur d'articles */}
              <p className="text-center text-foreground/60 mt-6">
                {filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''} au total
              </p>
            </>
          )}
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default Blog;
