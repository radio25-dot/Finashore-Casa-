import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { FeedComment, FeedPost } from '../data/finashoreData';
import { FinashoreLogo, SafeImage, VerifiedBadge } from './FinashoreBrand';

interface PostDetailModalProps {
  post: FeedPost | null;
  isLiked: boolean;
  isSaved: boolean;
  comments: FeedComment[];
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onAddComment: (postId: string, author: string, text: string) => void;
  onRequestQuote: () => void;
  onClose: () => void;
}

export function PostDetailModal({
  post,
  isLiked,
  isSaved,
  comments,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onRequestQuote,
  onClose,
}: PostDetailModalProps) {
  const [commentText, setCommentText] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  useEffect(() => {
    if (!post) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [post, onClose]);

  if (!post) return null;

  const totalLikes = post.initialLikes + (isLiked ? 1 : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, authorName.trim() || 'Visiteur Casablanca', trimmed);
    setCommentText('');
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard?.writeText(window.location.href);
    } catch {
      // Fallback gracefully if clipboard API is unavailable
    }
    setCopiedFeedback(true);
    window.setTimeout(() => setCopiedFeedback(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-0 sm:p-4 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
    >
      <div
        className="relative w-full h-full sm:h-auto sm:max-h-[90vh] max-w-5xl bg-white sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile header bar inside modal */}
        <div className="flex md:hidden items-center justify-between px-4 py-2.5 border-b border-slate-200 bg-white shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FinashoreLogo compact />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold text-slate-900 truncate">
                  finashore.casablanca
                </span>
                <VerifiedBadge className="w-3.5 h-3.5" />
              </div>
              <p className="text-xs text-slate-500 truncate">{post.location}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-600 hover:text-slate-900"
            aria-label="Fermer la publication"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Left Media Column */}
        <div className="w-full md:w-[56%] bg-slate-950 flex items-center justify-center min-h-[280px] sm:min-h-[360px] md:min-h-[540px] max-h-[48vh] md:max-h-[88vh] overflow-hidden">
          {post.type === 'photo' && post.image ? (
            <SafeImage
              src={post.image}
              alt={post.imageAlt}
              fallbackTitle={post.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className={`w-full h-full min-h-[320px] flex flex-col justify-center p-8 sm:p-12 text-white ${
                post.editorialCard?.theme === 'azure'
                  ? 'bg-gradient-to-br from-[#0369A1] to-[#0B2A6B]'
                  : post.editorialCard?.theme === 'slate'
                    ? 'bg-gradient-to-br from-slate-900 to-slate-800'
                    : 'bg-gradient-to-br from-[#0B2A6B] to-[#0284C7]'
              }`}
            >
              <p className="text-xs font-medium text-sky-200 mb-3">
                {post.editorialCard?.kicker}
              </p>
              <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight tabular-nums mb-4">
                {post.editorialCard?.metric}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold mb-3">
                {post.editorialCard?.headline}
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed max-w-md">
                {post.editorialCard?.subtext}
              </p>
            </div>
          )}
        </div>

        {/* Right Details + Comments Column */}
        <div className="w-full md:w-[44%] flex flex-col bg-white min-h-0 flex-1">
          {/* Desktop Post Header */}
          <div className="hidden md:flex items-center justify-between px-5 py-3.5 border-b border-slate-200 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <FinashoreLogo compact />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-slate-900 truncate">
                    finashore.casablanca
                  </span>
                  <VerifiedBadge className="w-3.5 h-3.5" />
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{post.location}</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Fermer la fenêtre"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Caption & Comments */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                <span className="font-medium text-[#0B2A6B]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.timeAgo}</span>
              </div>
              <h3 className="font-display text-base font-bold text-slate-900 mb-2">
                {post.title}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{post.caption}</p>
              <p className="text-xs text-[#0284C7] mt-2.5">
                {post.hashtags.join(' ')}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-3">
              <p className="text-xs font-semibold text-slate-500">
                Commentaires ({comments.length})
              </p>
              {comments.length === 0 ? (
                <p className="text-xs text-slate-400">
                  Soyez le premier à laisser un commentaire ou une question à l’équipe Finashore.
                </p>
              ) : (
                comments.map((comment) => (
                  <div key={comment.id} className="text-sm">
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-slate-900">
                        {comment.author}
                      </span>
                      <span className="text-xs text-slate-400">
                        {comment.role} · {comment.timeAgo}
                      </span>
                    </div>
                    <p className="text-slate-700 text-sm mt-0.5 leading-snug">
                      {comment.text}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Actions Bar + Comment Input */}
          <div className="border-t border-slate-200 px-5 py-3 bg-white shrink-0 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label={isLiked ? 'Retirer le J’aime' : 'Aimer cette publication'}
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
                  onClick={() => {
                    const input = document.getElementById('modal-comment-input');
                    input?.focus();
                  }}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
                  aria-label="Commenter"
                >
                  <MessageCircle className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
                  aria-label="Partager le lien"
                >
                  <Send className="w-5 h-5" />
                </button>
                {copiedFeedback && (
                  <span className="text-xs font-medium text-[#0284C7] ml-1">
                    Lien copié
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestQuote();
                  }}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#0B2A6B] text-white rounded-lg hover:bg-[#0F3D91] transition-colors whitespace-nowrap"
                >
                  Contacter Finashore
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSave(post.id)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label={isSaved ? 'Retirer des favoris' : 'Enregistrer'}
                  aria-pressed={isSaved}
                >
                  <Bookmark
                    className={`w-5 h-5 ${
                      isSaved ? 'fill-slate-900 text-slate-900' : 'text-slate-800'
                    }`}
                  />
                </button>
              </div>
            </div>

            <p className="text-xs font-semibold text-slate-900 tabular-nums">
              {totalLikes} mentions J’aime
            </p>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Votre nom"
                className="w-24 sm:w-28 text-xs px-2.5 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0284C7]"
                aria-label="Votre nom"
              />
              <input
                id="modal-comment-input"
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Ajouter un commentaire..."
                className="flex-1 text-sm px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0284C7]"
                aria-label="Ajouter un commentaire"
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                className="px-3 py-2 text-xs font-semibold text-[#0284C7] disabled:text-slate-300 hover:text-[#0B2A6B] transition-colors whitespace-nowrap"
              >
                Publier
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
