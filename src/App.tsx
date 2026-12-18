import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Briefcase,
  Building2,
  Compass,
  Grid3X3,
  Heart,
  Home,
  LayoutList,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Pin,
  Play,
  Send,
  UserCheck,
} from 'lucide-react';
import {
  FEED_POSTS,
  FINASHORE_PROFILE,
  FeedComment,
  FeedPost,
  JOB_OFFERS,
  STORY_HIGHLIGHTS,
  StoryHighlight,
} from './data/finashoreData';
import { FinashoreLogo, SafeImage, VerifiedBadge } from './components/FinashoreBrand';
import { StoryViewerModal } from './components/StoryViewerModal';
import { PostDetailModal } from './components/PostDetailModal';
import {
  CareersSection,
  ContactAndSeoSection,
  ServicesSection,
} from './components/ServicesAndCareers';

type NavTab = 'profile' | 'feed' | 'services' | 'careers' | 'contact';
type ProfileSubTab = 'grid' | 'feed' | 'saved';

const STORAGE_KEYS = {
  likes: 'finashore_liked_posts_v1',
  saves: 'finashore_saved_posts_v1',
  stories: 'finashore_viewed_stories_v1',
  comments: 'finashore_post_comments_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTab>('profile');
  const [profileSubTab, setProfileSubTab] = useState<ProfileSubTab>('grid');
  const [activeStory, setActiveStory] = useState<StoryHighlight | null>(null);
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [isFollowing, setIsFollowing] = useState<boolean>(false);

  const [likedIds, setLikedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.likes, ['post-plateau'])
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.saves, [])
  );
  const [viewedStoryIds, setViewedStoryIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.stories, [])
  );
  const [customComments, setCustomComments] = useState<Record<string, FeedComment[]>>(() =>
    readStorage<Record<string, FeedComment[]>>(STORAGE_KEYS.comments, {})
  );

  const [contactMode, setContactMode] = useState<'b2b' | 'candidate'>('b2b');
  const [contactSubject, setContactSubject] = useState<string>('');
  const [inlineCommentDrafts, setInlineCommentDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.likes, JSON.stringify(likedIds));
    } catch {
      // Ignore storage errors
    }
  }, [likedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saves, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.stories, JSON.stringify(viewedStoryIds));
    } catch {
      // Ignore storage errors
    }
  }, [viewedStoryIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(customComments));
    } catch {
      // Ignore storage errors
    }
  }, [customComments]);

  const toggleLike = (postId: string) => {
    setLikedIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const toggleSave = (postId: string) => {
    setSavedIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const addComment = (postId: string, author: string, text: string) => {
    const newComment: FeedComment = {
      id: `user-${Date.now()}`,
      author,
      role: 'Visiteur',
      text,
      timeAgo: 'À l’instant',
    };
    setCustomComments((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), newComment],
    }));
  };

  const getCommentsForPost = (post: FeedPost): FeedComment[] => [
    ...post.comments,
    ...(customComments[post.id] || []),
  ];

  const openStory = (highlight: StoryHighlight) => {
    setActiveStory(highlight);
    setViewedStoryIds((prev) =>
      prev.includes(highlight.id) ? prev : [...prev, highlight.id]
    );
  };

  const navigateTo = (tab: NavTab) => {
    setActiveNav(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuoteFlow = (subject = 'Devis Relation Client B2B') => {
    setContactMode('b2b');
    setContactSubject(subject);
    navigateTo('contact');
  };

  const openCareerApplication = (jobTitle = 'Conseiller Clientèle Francophone') => {
    setContactMode('candidate');
    setContactSubject(jobTitle);
    navigateTo('contact');
  };

  const activePost = useMemo(
    () => FEED_POSTS.find((p) => p.id === activePostId) || null,
    [activePostId]
  );

  const displayedGridPosts = useMemo(() => {
    if (profileSubTab === 'saved') {
      return FEED_POSTS.filter((p) => savedIds.includes(p.id));
    }
    return FEED_POSTS;
  }, [profileSubTab, savedIds]);

  const navItems: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'profile', label: 'Profil', icon: Home },
    { id: 'feed', label: 'Fil d’actualité', icon: Compass },
    { id: 'services', label: 'Services B2B', icon: Building2 },
    { id: 'careers', label: 'Carrières', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const renderFeedCard = (post: FeedPost) => {
    const isLiked = likedIds.includes(post.id);
    const isSaved = savedIds.includes(post.id);
    const comments = getCommentsForPost(post);
    const totalLikes = post.initialLikes + (isLiked ? 1 : 0);
    const draft = inlineCommentDrafts[post.id] || '';

    return (
      <article
        key={post.id}
        className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
      >
        {/* Post Header */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => openStory(STORY_HIGHLIGHTS[0])}
              className="p-[2px] rounded-full finashore-story-ring shrink-0"
              aria-label="Voir la story Sidi Maarouf"
            >
              <span className="block bg-white p-[2px] rounded-full">
                <FinashoreLogo compact />
              </span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-slate-900 truncate">
                  {FINASHORE_PROFILE.handle}
                </span>
                <VerifiedBadge className="w-3.5 h-3.5" />
                <span className="text-xs text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-slate-500 whitespace-nowrap">
                  {post.timeAgo}
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate">{post.location}</p>
            </div>
          </div>
          <span className="text-xs font-medium text-[#0284C7] whitespace-nowrap shrink-0">
            {post.category}
          </span>
        </header>

        {/* Post Media */}
        <button
          type="button"
          onClick={() => setActivePostId(post.id)}
          className="w-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          aria-label={`Ouvrir la publication : ${post.title}`}
        >
          {post.type === 'photo' && post.image ? (
            <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-slate-100 overflow-hidden">
              <SafeImage
                src={post.image}
                alt={post.imageAlt}
                fallbackTitle={post.title}
                className="w-full h-full object-cover hover:scale-[1.01] transition-transform duration-200"
              />
            </div>
          ) : (
            <div
              className={`aspect-[16/10] w-full flex flex-col justify-center px-7 sm:px-10 py-8 text-white ${
                post.editorialCard?.theme === 'azure'
                  ? 'bg-gradient-to-br from-[#0369A1] to-[#0B2A6B]'
                  : post.editorialCard?.theme === 'slate'
                    ? 'bg-gradient-to-br from-slate-900 to-slate-800'
                    : 'bg-gradient-to-br from-[#0B2A6B] to-[#0284C7]'
              }`}
            >
              <p className="text-xs font-medium text-sky-200 mb-2">
                {post.editorialCard?.kicker}
              </p>
              <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight tabular-nums mb-2">
                {post.editorialCard?.metric}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold mb-1.5">
                {post.editorialCard?.headline}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-lg">
                {post.editorialCard?.subtext}
              </p>
            </div>
          )}
        </button>

        {/* Actions & Caption */}
        <div className="px-4 pt-3 pb-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => toggleLike(post.id)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
                aria-label={isLiked ? 'Retirer le J’aime' : 'Aimer'}
                aria-pressed={isLiked}
              >
                <Heart
                  className={`w-6 h-6 transition-transform active:scale-90 ${
                    isLiked ? 'fill-rose-600 text-rose-600' : 'text-slate-800'
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => setActivePostId(post.id)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
                aria-label="Voir et ajouter des commentaires"
              >
                <MessageCircle className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() => openQuoteFlow(post.title)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
                aria-label="Contacter à propos de ce sujet"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleSave(post.id)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
              aria-label={isSaved ? 'Retirer des enregistrements' : 'Enregistrer'}
              aria-pressed={isSaved}
            >
              <Bookmark
                className={`w-5 h-5 ${
                  isSaved ? 'fill-slate-900 text-slate-900' : 'text-slate-800'
                }`}
              />
            </button>
          </div>

          <p className="text-sm font-semibold text-slate-900 tabular-nums">
            {totalLikes} mentions J’aime
          </p>

          <div className="text-sm text-slate-800 leading-relaxed">
            <span className="font-semibold text-slate-900 mr-1.5">
              {FINASHORE_PROFILE.handle}
            </span>
            {post.caption}
          </div>

          <p className="text-xs text-[#0284C7]">{post.hashtags.join(' ')}</p>

          {comments.length > 0 && (
            <button
              type="button"
              onClick={() => setActivePostId(post.id)}
              className="text-xs text-slate-500 hover:text-slate-800 transition-colors"
            >
              Afficher {comments.length === 1 ? 'le commentaire' : `les ${comments.length} commentaires`}
            </button>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.trim()) return;
              addComment(post.id, 'Visiteur Casablanca', draft.trim());
              setInlineCommentDrafts((prev) => ({ ...prev, [post.id]: '' }));
            }}
            className="flex items-center gap-2 pt-2 border-t border-slate-100"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) =>
                setInlineCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
              }
              placeholder="Ajouter un commentaire..."
              className="flex-1 text-sm py-1.5 bg-transparent focus:outline-none text-slate-800 placeholder:text-slate-400"
              aria-label={`Commenter ${post.title}`}
            />
            {draft.trim() && (
              <button
                type="submit"
                className="text-xs font-semibold text-[#0284C7] hover:text-[#0B2A6B] px-2 py-1"
              >
                Publier
              </button>
            )}
          </form>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 flex flex-col md:flex-row">
      {/* MOBILE TOP APP BAR (< md): Compact 52px, single row */}
      <header className="md:hidden sticky top-0 z-30 h-[52px] bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateTo('profile')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-lg"
          aria-label="Accueil Finashore"
        >
          <FinashoreLogo />
        </button>

        <button
          type="button"
          onClick={() => openQuoteFlow()}
          className="px-3.5 py-2 bg-[#0B2A6B] text-white text-xs font-semibold rounded-lg hover:bg-[#0F3D91] transition-colors whitespace-nowrap shrink-0"
        >
          Demander un devis
        </button>
      </header>

      {/* TABLET & DESKTOP LEFT SIDEBAR (Instagram Navigation Rail) */}
      <aside
        aria-label="Navigation principale"
        className="hidden md:flex md:flex-col md:justify-between md:fixed md:inset-y-0 md:left-0 md:w-[76px] xl:w-[232px] bg-white border-r border-slate-200 z-30 px-3 xl:px-5 py-6"
      >
        <div className="space-y-8">
          <button
            type="button"
            onClick={() => navigateTo('profile')}
            className="flex items-center justify-center xl:justify-start w-full px-1 py-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            aria-label="Finashore Casablanca Accueil"
          >
            <span className="xl:hidden">
              <FinashoreLogo compact />
            </span>
            <span className="hidden xl:inline-flex">
              <FinashoreLogo />
            </span>
          </button>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  title={item.label}
                  className={`w-full min-h-[46px] flex items-center justify-center xl:justify-start gap-3.5 px-3 rounded-xl text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                    isActive
                      ? 'bg-slate-100 font-bold text-slate-900'
                      : 'font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? 'text-[#0B2A6B]' : 'text-slate-600'
                    }`}
                  />
                  <span className="hidden xl:inline truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => openQuoteFlow()}
            className="w-full min-h-[44px] flex items-center justify-center gap-2 px-3 xl:px-4 py-2.5 bg-[#0B2A6B] text-white text-xs font-semibold rounded-xl hover:bg-[#0F3D91] transition-colors whitespace-nowrap"
            title="Demander un devis B2B"
          >
            <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline">Demander un devis</span>
          </button>

          <p className="hidden xl:block text-[11px] text-slate-400 px-1 leading-snug">
            Sidi Maarouf, Casablanca · Opérations 24/7
          </p>
        </div>
      </aside>

      {/* MAIN RESPONSIVE WORKSPACE */}
      <div className="flex-1 md:pl-[76px] xl:pl-[232px] pb-[72px] md:pb-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 flex flex-col xl:flex-row gap-8 items-start">
          {/* PRIMARY CONTENT COLUMN */}
          <main className="flex-1 min-w-0 w-full space-y-8">
            {/* PROFILE VIEW (Default Instagram Profile + Grid + Highlights + Below-fold Overview) */}
            {activeNav === 'profile' && (
              <>
                {/* Instagram Profile Header */}
                <section
                  aria-label="Profil officiel Finashore"
                  className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-9">
                    {/* Profile Avatar inside Instagram-style gradient ring */}
                    <button
                      type="button"
                      onClick={() => openStory(STORY_HIGHLIGHTS[0])}
                      className="p-[3px] rounded-full finashore-story-ring shrink-0 self-center sm:self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                      aria-label="Voir la story de présentation Finashore Sidi Maarouf"
                    >
                      <span className="block w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white p-1 overflow-hidden">
                        <SafeImage
                          src="/src/assets/images/finashore_conseillere_portrait_1797581721685.jpg"
                          alt="Finashore Centre d'Appel Casablanca Sidi Maarouf"
                          fallbackTitle="Finashore"
                          className="w-full h-full object-cover rounded-full"
                        />
                      </span>
                    </button>

                    {/* Profile Identity, Stats & Actions */}
                    <div className="flex-1 min-w-0 w-full space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 truncate">
                            {FINASHORE_PROFILE.handle}
                          </h1>
                          <VerifiedBadge className="w-5 h-5" />
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            onClick={() => setIsFollowing((f) => !f)}
                            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                              isFollowing
                                ? 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                                : 'bg-[#0B2A6B] text-white hover:bg-[#0F3D91]'
                            }`}
                          >
                            {isFollowing ? (
                              <>
                                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                Abonné(e)
                              </>
                            ) : (
                              'Suivre'
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => openQuoteFlow()}
                            className="px-4 py-2 text-xs font-semibold bg-slate-100 text-slate-900 rounded-xl hover:bg-slate-200 transition-colors whitespace-nowrap"
                          >
                            Demander un devis
                          </button>
                          <button
                            type="button"
                            onClick={() => openCareerApplication()}
                            className="px-4 py-2 text-xs font-semibold border border-slate-200 text-slate-800 rounded-xl hover:bg-slate-50 transition-colors whitespace-nowrap"
                          >
                            Postuler
                          </button>
                        </div>
                      </div>

                      {/* Stats Row (Instagram format with tabular numerals) */}
                      <div className="grid grid-cols-3 gap-4 py-3 border-y border-slate-100 max-w-md">
                        <div>
                          <span className="font-display text-base sm:text-lg font-bold text-slate-900 tabular-nums block sm:inline sm:mr-1.5">
                            {FINASHORE_PROFILE.stats.posts}
                          </span>
                          <span className="text-xs sm:text-sm text-slate-600">
                            publications
                          </span>
                        </div>
                        <div>
                          <span className="font-display text-base sm:text-lg font-bold text-slate-900 tabular-nums block sm:inline sm:mr-1.5">
                            {FINASHORE_PROFILE.stats.followers}
                          </span>
                          <span className="text-xs sm:text-sm text-slate-600">
                            abonnés
                          </span>
                        </div>
                        <div>
                          <span className="font-display text-base sm:text-lg font-bold text-slate-900 tabular-nums block sm:inline sm:mr-1.5">
                            {FINASHORE_PROFILE.stats.satisfaction}
                          </span>
                          <span className="text-xs sm:text-sm text-slate-600">
                            CSAT client
                          </span>
                        </div>
                      </div>

                      {/* Bio Section (Zero-Pill clean unboxed text) */}
                      <div className="space-y-1.5 text-sm">
                        <p className="font-display font-bold text-slate-900">
                          {FINASHORE_PROFILE.displayName} · {FINASHORE_PROFILE.tagline}
                        </p>
                        {FINASHORE_PROFILE.bioLines.map((line) => (
                          <p key={line} className="text-slate-600 leading-relaxed">
                            {line}
                          </p>
                        ))}
                        <p className="pt-1">
                          <button
                            type="button"
                            onClick={() => navigateTo('contact')}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0B2A6B] transition-colors"
                          >
                            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{FINASHORE_PROFILE.addressShort}</span>
                          </button>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Story Highlights Carousel ("À la une") */}
                  <div className="mt-7 pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar pb-1">
                      {STORY_HIGHLIGHTS.map((highlight) => {
                        const isViewed = viewedStoryIds.includes(highlight.id);
                        return (
                          <button
                            key={highlight.id}
                            type="button"
                            onClick={() => openStory(highlight)}
                            className="flex flex-col items-center gap-2 shrink-0 group focus-visible:outline-none"
                          >
                            <span
                              className={`p-[2.5px] rounded-full transition-transform duration-150 group-hover:scale-105 ${
                                isViewed
                                  ? 'finashore-story-ring-viewed'
                                  : 'finashore-story-ring'
                              }`}
                            >
                              <span className="block w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-white p-[2.5px] overflow-hidden">
                                {highlight.coverImage ? (
                                  <SafeImage
                                    src={highlight.coverImage}
                                    alt={highlight.label}
                                    fallbackTitle={highlight.label}
                                    className="w-full h-full object-cover rounded-full"
                                  />
                                ) : (
                                  <span className="w-full h-full rounded-full bg-gradient-to-br from-[#0B2A6B] to-[#0284C7] text-white font-display font-bold text-sm flex items-center justify-center">
                                    {highlight.coverShortText}
                                  </span>
                                )}
                              </span>
                            </span>
                            <span className="text-xs font-medium text-slate-700 max-w-[80px] truncate">
                              {highlight.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* Instagram Profile Tabs + 3-Column Photo Grid */}
                <section aria-label="Galerie et publications Finashore">
                  <div className="flex items-center justify-center gap-8 border-t border-slate-200 mb-5">
                    <button
                      type="button"
                      onClick={() => setProfileSubTab('grid')}
                      className={`flex items-center gap-2 py-3.5 text-xs font-semibold tracking-wide border-t-2 -mt-[1px] transition-colors whitespace-nowrap ${
                        profileSubTab === 'grid'
                          ? 'border-slate-900 text-slate-900'
                          : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <Grid3X3 className="w-4 h-4" aria-hidden="true" />
                      <span>Publications</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setProfileSubTab('feed')}
                      className={`flex items-center gap-2 py-3.5 text-xs font-semibold tracking-wide border-t-2 -mt-[1px] transition-colors whitespace-nowrap ${
                        profileSubTab === 'feed'
                          ? 'border-slate-900 text-slate-900'
                          : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <LayoutList className="w-4 h-4" aria-hidden="true" />
                      <span>Vue Fil</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setProfileSubTab('saved')}
                      className={`flex items-center gap-2 py-3.5 text-xs font-semibold tracking-wide border-t-2 -mt-[1px] transition-colors whitespace-nowrap ${
                        profileSubTab === 'saved'
                          ? 'border-slate-900 text-slate-900'
                          : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" aria-hidden="true" />
                      <span>Enregistrés ({savedIds.length})</span>
                    </button>
                  </div>

                  {profileSubTab === 'feed' ? (
                    <div className="max-w-2xl mx-auto space-y-6">
                      {FEED_POSTS.map((post) => renderFeedCard(post))}
                    </div>
                  ) : displayedGridPosts.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
                      <Bookmark className="w-8 h-8 text-slate-300 mx-auto" aria-hidden="true" />
                      <h3 className="font-display text-base font-bold text-slate-900">
                        Aucune publication enregistrée
                      </h3>
                      <p className="text-sm text-slate-500 max-w-sm mx-auto">
                        Cliquez sur l’icône signet d’une publication pour retrouver facilement
                        nos photos de plateaux ou offres à Sidi Maarouf.
                      </p>
                      <button
                        type="button"
                        onClick={() => setProfileSubTab('grid')}
                        className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-xl hover:bg-[#0B2A6B] transition-colors"
                      >
                        Revenir aux publications
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-1 sm:gap-2.5 lg:gap-4">
                      {displayedGridPosts.map((post) => {
                        const isLiked = likedIds.includes(post.id);
                        const likesCount = post.initialLikes + (isLiked ? 1 : 0);
                        const commentsCount = getCommentsForPost(post).length;

                        return (
                          <button
                            key={post.id}
                            type="button"
                            onClick={() => setActivePostId(post.id)}
                            className="group relative aspect-square bg-slate-100 rounded-lg sm:rounded-xl overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                            aria-label={`Ouvrir ${post.title}`}
                          >
                            {post.type === 'photo' && post.image ? (
                              <SafeImage
                                src={post.image}
                                alt={post.imageAlt}
                                fallbackTitle={post.title}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <div
                                className={`w-full h-full p-3 sm:p-5 flex flex-col justify-between text-white ${
                                  post.editorialCard?.theme === 'azure'
                                    ? 'bg-gradient-to-br from-[#0369A1] to-[#0B2A6B]'
                                    : post.editorialCard?.theme === 'slate'
                                      ? 'bg-gradient-to-br from-slate-900 to-slate-800'
                                      : 'bg-gradient-to-br from-[#0B2A6B] to-[#0284C7]'
                                }`}
                              >
                                <span className="text-[10px] sm:text-xs font-medium text-sky-200 line-clamp-1">
                                  {post.editorialCard?.kicker}
                                </span>
                                <div>
                                  <p className="font-display text-lg sm:text-2xl lg:text-3xl font-bold tabular-nums leading-none mb-1">
                                    {post.editorialCard?.metric}
                                  </p>
                                  <p className="text-[11px] sm:text-xs text-slate-100 font-medium line-clamp-2">
                                    {post.editorialCard?.headline}
                                  </p>
                                </div>
                              </div>
                            )}

                            {/* Corner Pin / Reel Icon */}
                            {post.isPinned && (
                              <span
                                className="absolute top-2 right-2 bg-slate-950/60 text-white p-1.5 rounded-lg"
                                aria-label="Publication épinglée"
                              >
                                <Pin className="w-3.5 h-3.5" aria-hidden="true" />
                              </span>
                            )}
                            {post.isReel && !post.isPinned && (
                              <span
                                className="absolute top-2 right-2 bg-slate-950/60 text-white p-1.5 rounded-lg"
                                aria-label="Format Academy"
                              >
                                <Play className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                              </span>
                            )}

                            {/* Hover Overlay (Desktop) */}
                            <div className="hidden sm:flex absolute inset-0 bg-slate-950/55 opacity-0 group-hover:opacity-100 transition-opacity duration-150 items-center justify-center gap-5 text-white font-semibold text-sm">
                              <span className="flex items-center gap-1.5 tabular-nums">
                                <Heart className="w-4 h-4 fill-white" aria-hidden="true" />
                                {likesCount}
                              </span>
                              <span className="flex items-center gap-1.5 tabular-nums">
                                <MessageCircle className="w-4 h-4 fill-white" aria-hidden="true" />
                                {commentsCount}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Full B2B Services, Careers & SEO Local Casablanca Overview */}
                <div className="pt-4 space-y-12 border-t border-slate-200">
                  <ServicesSection onRequestQuote={openQuoteFlow} />
                  <CareersSection onApplyForJob={openCareerApplication} />
                  <ContactAndSeoSection
                    initialMode={contactMode}
                    preselectedSubject={contactSubject}
                  />
                </div>
              </>
            )}

            {/* DEDICATED FEED VIEW */}
            {activeNav === 'feed' && (
              <section aria-labelledby="feed-heading" className="max-w-2xl mx-auto space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <p className="text-xs font-semibold text-[#0284C7] mb-1">
                    Actualités Finashore · Sidi Maarouf
                  </p>
                  <h1
                    id="feed-heading"
                    className="font-display text-2xl font-bold text-slate-900"
                  >
                    Le fil d’actualité du centre d’appel
                  </h1>
                </div>
                {FEED_POSTS.map((post) => renderFeedCard(post))}
              </section>
            )}

            {/* DEDICATED SERVICES VIEW */}
            {activeNav === 'services' && (
              <ServicesSection onRequestQuote={openQuoteFlow} />
            )}

            {/* DEDICATED CAREERS VIEW */}
            {activeNav === 'careers' && (
              <CareersSection onApplyForJob={openCareerApplication} />
            )}

            {/* DEDICATED CONTACT & LOCAL SEO VIEW */}
            {activeNav === 'contact' && (
              <ContactAndSeoSection
                initialMode={contactMode}
                preselectedSubject={contactSubject}
              />
            )}

            {/* Quiet SEO Footer */}
            <footer className="pt-8 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-slate-800">
                  Finashore · Centre d’Appel &amp; Relation Client à Casablanca
                </p>
                <p className="mt-1">
                  Lotissement La Colline II, Sidi Maarouf, 20270 Casablanca, Maroc ·{' '}
                  <a
                    href="tel:+212522473722"
                    className="hover:text-slate-900 font-medium transition-colors"
                  >
                    {FINASHORE_PROFILE.phone}
                  </a>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo('services')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Services B2B
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('careers')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Recrutement Sidi Maarouf
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Contact
                </button>
                <span>© 2026 Finashore</span>
              </div>
            </footer>
          </main>

          {/* DESKTOP RIGHT CONTEXTUAL RAIL (Instagram Web right panel) */}
          <aside
            aria-label="Informations clés Finashore"
            className="hidden xl:flex xl:flex-col w-[300px] shrink-0 sticky top-8 space-y-5"
          >
            {/* Account Summary Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-3">
                <FinashoreLogo compact />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-sm font-bold text-slate-900 truncate">
                      {FINASHORE_PROFILE.handle}
                    </span>
                    <VerifiedBadge className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    Sidi Maarouf, Casablanca
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
                <div>
                  <p className="font-display text-base font-bold text-slate-900 tabular-nums">
                    350+
                  </p>
                  <p className="text-slate-500">Positions actives</p>
                </div>
                <div>
                  <p className="font-display text-base font-bold text-slate-900 tabular-nums">
                    98,4 %
                  </p>
                  <p className="text-slate-500">Satisfaction SLA</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openQuoteFlow()}
                className="w-full py-2.5 px-4 bg-[#0B2A6B] text-white text-xs font-semibold rounded-xl hover:bg-[#0F3D91] transition-colors"
              >
                Planifier un appel B2B
              </button>
            </div>

            {/* Open Roles Quick Access */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-bold text-slate-900">
                  Recrutement Sidi Maarouf
                </h2>
                <button
                  type="button"
                  onClick={() => navigateTo('careers')}
                  className="text-xs font-semibold text-[#0284C7] hover:text-[#0B2A6B]"
                >
                  Tout voir
                </button>
              </div>

              <div className="space-y-3">
                {JOB_OFFERS.slice(0, 3).map((job) => (
                  <div
                    key={job.id}
                    className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 leading-snug line-clamp-2">
                        {job.title}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {job.contract} · Casablanca
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openCareerApplication(job.title)}
                      className="text-xs font-semibold text-[#0284C7] hover:text-[#0B2A6B] whitespace-nowrap shrink-0 pt-0.5"
                    >
                      Postuler
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-2 text-[11px] text-slate-400 leading-relaxed space-y-1">
              <p>Finashore · Centre d’appel Casablanca Sidi Maarouf</p>
              <p>Service client · Télévente · Support technique · Back-office</p>
            </div>
          </aside>
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR (< md): Fixed 56px + safe-area */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-5 h-[56px] items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className="min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? 'text-[#0B2A6B]' : 'text-slate-500'
                  }`}
                />
                <span
                  className={`text-[10px] tracking-tight truncate max-w-full ${
                    isActive ? 'font-bold text-[#0B2A6B]' : 'font-medium text-slate-500'
                  }`}
                >
                  {item.id === 'feed'
                    ? 'Flux'
                    : item.id === 'services'
                      ? 'Services'
                      : item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* INTERACTIVE MODALS */}
      <StoryViewerModal
        highlight={activeStory}
        onClose={() => setActiveStory(null)}
        onNavigateCta={(tab) => {
          if (tab === 'contact') openQuoteFlow();
          else if (tab === 'careers') navigateTo('careers');
          else navigateTo('services');
        }}
      />

      <PostDetailModal
        post={activePost}
        isLiked={activePost ? likedIds.includes(activePost.id) : false}
        isSaved={activePost ? savedIds.includes(activePost.id) : false}
        comments={activePost ? getCommentsForPost(activePost) : []}
        onToggleLike={toggleLike}
        onToggleSave={toggleSave}
        onAddComment={addComment}
        onRequestQuote={() => openQuoteFlow(activePost?.title)}
        onClose={() => setActivePostId(null)}
      />
    </div>
  );
}
