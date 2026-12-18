import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/hostsAndBlogs';
import { BlogArticle, BlogCategory } from '../types/travel';
import { AdventureFieldPlate, ResilientImage } from './AdventurePlates';

interface BlogsSectionProps {
  onSelectArticle: (article: BlogArticle) => void;
  initialHostFilterId?: string | null;
  onClearHostFilter?: () => void;
}

const BLOG_CATEGORIES: BlogCategory[] = [
  'All Stories',
  'Host Dispatches',
  'Traveler Stories',
  'Route & Visa Guides',
  'Adventure Playbooks'
];

export function BlogsSection({
  onSelectArticle,
  initialHostFilterId,
  onClearHostFilter
}: BlogsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All Stories');
  const [searchQuery, setSearchQuery] = useState('');

  const leadArticle = BLOG_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      if (initialHostFilterId && article.authorHostId !== initialHostFilterId) {
        return false;
      }
      const matchesCat =
        selectedCategory === 'All Stories' || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.destination.toLowerCase().includes(q) ||
        article.authorName.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery, initialHostFilterId]);

  return (
    <main className="bg-[#0A0D12] text-[#F5F7FA]">
      {/* Journal Header */}
      <section className="border-b border-white/10 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#FF7B5C] tracking-wide">
                NomadMate Journal · Stories &amp; Field Dispatches
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mt-2 leading-[1.08] text-balance">
                Stories from the road, host notes, and practical route guides.
              </h1>
            </div>

            <div className="w-full lg:w-80 flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#141A23] border border-white/15">
              <Search size={16} className="text-[#FF7B5C] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations, hosts, guides..."
                aria-label="Search blog stories"
                className="w-full bg-transparent text-sm text-white placeholder:text-[#7E899B] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {BLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#FF5A36] text-white'
                      : 'bg-[#141A23] text-[#A2ACBD] border border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {initialHostFilterId && onClearHostFilter && (
              <button
                type="button"
                onClick={onClearHostFilter}
                className="text-xs font-semibold text-[#FF7B5C] hover:underline cursor-pointer"
              >
                Showing host dispatches · Show all articles
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Featured Lead Story (shown when unfiltered) */}
      {selectedCategory === 'All Stories' && !searchQuery.trim() && !initialHostFilterId && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <article className="border border-white/10 rounded-2xl overflow-hidden bg-[#141A23] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 min-h-[280px] bg-[#1B2230]">
              <ResilientImage
                src={leadArticle.imageUrl}
                alt={leadArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#A2ACBD] tabular-nums">
                  <span className="text-[#FF7B5C] font-semibold">Featured Dispatch</span>
                  <span aria-hidden="true"> · </span>
                  <span>{leadArticle.destination}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{leadArticle.readTime}</span>
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-3 leading-snug text-balance">
                  {leadArticle.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#B4BECE] leading-relaxed">
                  {leadArticle.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">{leadArticle.authorName}</p>
                  <p className="text-xs text-[#A2ACBD]">
                    {leadArticle.authorRole} · {leadArticle.publishedDate}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectArticle(leadArticle)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read Full Story
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        {filteredArticles.length === 0 ? (
          <div className="border border-white/10 rounded-2xl p-12 text-center bg-[#121720]">
            <h3 className="font-display text-xl font-bold text-white">
              No stories matched your search
            </h3>
            <p className="mt-2 text-sm text-[#A2ACBD]">
              Try another keyword or reset back to All Stories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Stories');
                setSearchQuery('');
                onClearHostFilter?.();
              }}
              className="mt-5 px-5 py-2.5 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] cursor-pointer"
            >
              Show All Stories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="group border border-white/10 rounded-2xl overflow-hidden bg-[#141A23] flex flex-col transition-transform duration-150 hover:-translate-y-0.5 hover:border-white/20"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#1B2230]">
                  {article.imageUrl ? (
                    <ResilientImage
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <AdventureFieldPlate
                      kind="aarti"
                      coordinates="VFS · E-VISA · TRANSIT"
                      elevationOrStretch="NomadMate Route Playbook"
                      location={article.destination}
                    />
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#A2ACBD] tabular-nums">
                      <span className="text-[#FF7B5C] font-semibold">{article.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readTime}</span>
                    </p>
                    <h3 className="font-display text-xl font-bold text-white mt-2 leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#B4BECE] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {article.authorName}
                      </p>
                      <p className="text-[11px] text-[#8A95A8] tabular-nums">
                        {article.publishedDate}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7B5C] hover:text-[#FF927A] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Read Story
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
