import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Tag, MessageSquare, AlertCircle } from 'lucide-react';
import { BlogComment, BlogPost } from '../../types';
import { trackMetaEvent } from '../../utils/analytics';
import { useTranslation } from '../../i18n/LanguageContext';
import { getCategoryLabel, normalizeBlogCategory } from '../../i18n/categoryLabels';
import { getLocalizedArticle } from '../../utils/localizedData';
import { formatLocalizedDate } from '../../i18n/config';

interface ArticleDetailPageProps {
  article: BlogPost;
  allArticles: BlogPost[];
  onSelectArticle: (a: BlogPost) => void;
  onAddComment?: (
    postId: string,
    comment: { author: string; email: string; content: string }
  ) => Promise<BlogComment | void>;
  onRequestQuote: () => void;
  onNavigateInsights: () => void;
  onNavigateHome: () => void;
}

export default function ArticleDetailPage({
  article,
  allArticles,
  onSelectArticle,
  onAddComment,
  onRequestQuote,
  onNavigateInsights,
  onNavigateHome
}: ArticleDetailPageProps) {
  const { currentLang, ui } = useTranslation();
  const localizedArticle = getLocalizedArticle(article, currentLang);

  const [commentName, setCommentName] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [comments, setComments] = useState<BlogComment[]>(article.comments || []);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);

  useEffect(() => {
    setComments(article.comments || []);
  }, [article.id, article.comments]);

  useEffect(() => {
    if (localizedArticle) {
      trackMetaEvent('ViewContent', {
        content_name: localizedArticle.title,
        content_category: localizedArticle.category || 'Export Insights',
        content_ids: [localizedArticle.id],
        content_type: 'article'
      });
    }
  }, [article.id]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentBody.trim()) return;

    setSubmitting(true);
    setCommentError(null);
    const payload = {
      author: commentName.trim(),
      email: commentEmail.trim(),
      content: commentBody.trim()
    };

    try {
      let createdComment: BlogComment | undefined;
      if (onAddComment) {
        const res = await onAddComment(article.id, payload);
        if (res) createdComment = res;
      }

      if (!createdComment) {
        createdComment = {
          id: `c-${Date.now()}`,
          author: payload.author,
          email: payload.email,
          content: payload.content,
          createdAt: new Date().toISOString()
        };
      }

      setComments((prev) => {
        if (prev.some((c) => c.id === createdComment!.id)) return prev;
        return [...prev, createdComment!];
      });
      setCommentName('');
      setCommentEmail('');
      setCommentBody('');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err: any) {
      setCommentError(err?.message || 'Failed to save comment to database.');
    } finally {
      setSubmitting(false);
    }
  };

  const related = allArticles
    .filter((a) => a.id !== article.id)
    .slice(0, 2)
    .map((a) => getLocalizedArticle(a, currentLang));

  const categoryLabel = getCategoryLabel(
    'blog',
    normalizeBlogCategory(localizedArticle.category).slug,
    currentLang
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20">
      {/* Top Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.common.home}
            </button>
            <span>/</span>
            <button type="button" onClick={onNavigateInsights} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.articleDetail.breadcrumb}
            </button>
            <span>/</span>
            <span className="text-slate-900 font-semibold truncate max-w-xs">{localizedArticle.title}</span>
          </nav>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
        {/* Back Link */}
        <button
          type="button"
          onClick={onNavigateInsights}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#009bb3] mb-6 transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          <span>{ui.articleDetail.backToAll}</span>
        </button>

        {/* Title Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-[#009bb3] text-[11px] font-bold uppercase tracking-wider mb-3">
            {categoryLabel}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-serif-display leading-tight">
            {localizedArticle.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2 font-medium text-slate-700">
              {localizedArticle.author?.avatar && (
                <img
                  src={localizedArticle.author.avatar}
                  alt={localizedArticle.author?.name || 'Author'}
                  className="w-6 h-6 rounded-full object-cover"
                />
              )}
              <span>{localizedArticle.author?.name || 'Dried Seafood Global Editorial'}</span>
              {localizedArticle.author?.role && <span className="text-slate-400">({localizedArticle.author.role})</span>}
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{localizedArticle.publishedAt}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{localizedArticle.readTime}</span>
            </div>
          </div>

          {/* Featured Image */}
          {localizedArticle.coverImage && (
            <div className="mt-6 aspect-[16/9] rounded-xl overflow-hidden bg-slate-100">
              <img src={localizedArticle.coverImage} alt={localizedArticle.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Excerpt Lead */}
          <p className="mt-8 text-sm sm:text-base text-slate-700 font-medium leading-relaxed italic bg-slate-50 p-4 rounded-xl border border-slate-100">
            {localizedArticle.excerpt}
          </p>

          {/* Article Body */}
          <div className="mt-8 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4 whitespace-pre-line font-sans">
            {localizedArticle.content}
          </div>

          {/* Tags */}
          {localizedArticle.tags && localizedArticle.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1 mr-2">
                <Tag className="w-3 h-3" /> {ui.articleDetail.tagsLabel}
              </span>
              {localizedArticle.tags.map((tg, i) => (
                <span key={i} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">
                  #{tg}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Mid-Article B2B Quote Banner */}
        <div className="mt-8 bg-gradient-to-r from-slate-900 to-cyan-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div>
            <h3 className="text-lg font-bold font-serif-display">{ui.articleDetail.bannerTitle}</h3>
            <p className="text-xs text-slate-300 mt-1">{ui.articleDetail.bannerDesc}</p>
          </div>
          <button
            type="button"
            onClick={onRequestQuote}
            className="px-5 py-2.5 rounded-xl bg-[#009bb3] hover:bg-[#0d8a9e] text-white font-bold text-xs transition shrink-0 cursor-pointer"
          >
            {ui.common.requestQuote}
          </button>
        </div>

        {/* Comments Section */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
            <MessageSquare className="w-4 h-4 text-[#009bb3]" />
            <span>{ui.articleDetail.commentsTitle(comments.length)}</span>
          </h3>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="space-y-3 mb-8 pb-8 border-b border-slate-100">
            {submitted && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
                {ui.articleDetail.commentSuccess}
              </div>
            )}
            {commentError && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{commentError}</span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                placeholder={ui.articleDetail.namePlaceholder}
                required
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#009bb3]"
              />
              <input
                type="email"
                value={commentEmail}
                onChange={(e) => setCommentEmail(e.target.value)}
                placeholder={ui.articleDetail.emailPlaceholder}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#009bb3]"
              />
            </div>
            <textarea
              value={commentBody}
              onChange={(e) => setCommentBody(e.target.value)}
              placeholder={ui.articleDetail.commentPlaceholder}
              rows={3}
              required
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#009bb3]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-[#009bb3] transition disabled:opacity-50 cursor-pointer"
            >
              {submitting ? ui.articleDetail.posting : ui.articleDetail.postComment}
            </button>
          </form>

          {/* List of Comments */}
          <div className="space-y-4">
            {comments.map((cm, idx) => (
              <div key={cm.id || idx} className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>{cm.author}</span>
                  <span className="text-[10px] text-slate-400 font-normal">
                    {formatLocalizedDate(cm.createdAt, cm.createdAt, currentLang)}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">{cm.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectArticle(rel)}
                className="text-left bg-white p-4 rounded-2xl border border-slate-200 hover:border-[#009bb3] transition cursor-pointer"
              >
                <div className="text-[10px] font-bold text-[#009bb3] uppercase mb-1">
                  {getCategoryLabel('blog', normalizeBlogCategory(rel.category).slug, currentLang)}
                </div>
                <div className="text-sm font-bold text-slate-900 line-clamp-2">{rel.title}</div>
              </button>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
