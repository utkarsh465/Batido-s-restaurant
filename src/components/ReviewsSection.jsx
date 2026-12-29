import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, MessageSquarePlus, Star, Trash2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData.js';

const STORAGE_KEY = 'batidos_reviews_v1';

const AVATAR_TONES = {
  primary: 'bg-primary-fixed text-primary',
  secondary: 'bg-secondary-fixed text-secondary',
  tertiary: 'bg-tertiary-fixed text-tertiary',
};

const RATING_LABELS = {
  1: 'Needs improvement',
  2: 'Okay',
  3: 'Good',
  4: 'Very good',
  5: 'Loved it!',
};

const VISIT_TYPES = [
  'Dine-In',
  'Family Dinner',
  'Takeaway / Delivery',
  'Special Event',
];

const TONE_KEYS = ['primary', 'secondary', 'tertiary'];

function loadSavedReviews() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.quote === 'string'
    );
  } catch {
    return [];
  }
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'G';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ReviewsSection({ onShowToast }) {
  const [userReviews, setUserReviews] = useState(loadSavedReviews);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [visitType, setVisitType] = useState(VISIT_TYPES[0]);
  const [comment, setComment] = useState('');
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const formRef = useRef(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userReviews));
    } catch {
      // ignore storage quota errors
    }
  }, [userReviews]);

  const allReviews = [
    ...userReviews,
    ...TESTIMONIALS.map((item) => ({ ...item, rating: 5, isUserReview: false })),
  ];

  const INITIAL_VISIBLE_REVIEWS = 3;
  const visibleReviews = showAllReviews
    ? allReviews
    : allReviews.slice(0, INITIAL_VISIBLE_REVIEWS);
  const hiddenReviewCount = Math.max(0, allReviews.length - INITIAL_VISIBLE_REVIEWS);

  const totalCount = 1450 + userReviews.length;
  const activeRating = hoverRating || rating;

  const scrollToForm = () => {
    setSubmitted(false);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (rating < 1 || rating > 5) {
      setError('Please pick a star rating from 1 to 5.');
      return;
    }
    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (trimmedComment.length < 8) {
      setError('Please write a short note about your visit (at least 8 characters).');
      return;
    }

    const today = new Date().toLocaleDateString('en-IN', {
      month: 'short',
      year: 'numeric',
    });

    const newReview = {
      id: `user-${Date.now()}`,
      name: trimmedName,
      initials: getInitials(trimmedName),
      role: `${visitType} · ${today}`,
      quote: `"${trimmedComment.replace(/^["“]+|["”]+$/g, '')}"`,
      rating,
      tone: TONE_KEYS[userReviews.length % TONE_KEYS.length],
      isUserReview: true,
    };

    setUserReviews((prev) => [newReview, ...prev]);
    setName('');
    setComment('');
    setRating(5);
    setHoverRating(0);
    setVisitType(VISIT_TYPES[0]);
    setError(null);
    setSubmitted(true);
    onShowToast?.('Thank you for sharing your feedback with Batido\'s!');
  };

  const handleDeleteReview = (id) => {
    setUserReviews((prev) => prev.filter((item) => item.id !== id));
    onShowToast?.('Your review has been removed.');
  };

  return (
    <section
      id="reviews-section"
      className="w-full py-20 px-5 sm:px-6 lg:px-12 bg-surface-container-low scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Aggregate Rating Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-surface-container-lowest shadow-sm border border-surface-container/60">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary font-bold text-2xl tabular-nums shrink-0">
              4.9
            </div>
            <div>
              <div className="flex items-center gap-1 text-secondary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-base sm:text-lg font-semibold text-on-surface mt-0.5 tabular-nums">
                Rated 4.9/5 by {totalCount.toLocaleString('en-IN')}+ Diners
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-on-surface-variant text-xs sm:text-[13px] font-medium">
              <span>Google Verified Reviews</span>
              <span aria-hidden="true">·</span>
              <span>OpenTable Diners&apos; Choice 2025</span>
            </div>
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs sm:text-sm font-semibold hover:bg-primary-container hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/25 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <MessageSquarePlus className="w-4 h-4 shrink-0" />
              <span>Share Feedback</span>
            </button>
          </div>
        </div>

        {/* Testimonial Grid */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleReviews.map((item) => {
            const starCount = Math.min(5, Math.max(1, Number(item.rating) || 5));
            return (
              <article
                key={item.id}
                className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-5 border border-surface-container/60"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-secondary text-sm"
                      aria-label={`${starCount} out of 5 stars`}
                    >
                      {'★'.repeat(starCount)}
                      <span className="text-surface-dim">{'★'.repeat(5 - starCount)}</span>
                    </div>
                    {item.isUserReview && (
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(item.id)}
                        aria-label={`Remove review by ${item.name}`}
                        title="Remove your review"
                        className="p-1.5 rounded-full text-on-surface-variant/70 hover:text-error hover:bg-error-container/40 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="text-[15px] text-on-surface italic leading-relaxed">
                    {item.quote}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-3 border-t border-surface-container">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                      AVATAR_TONES[item.tone] || AVATAR_TONES.primary
                    }`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-on-surface-variant truncate">{item.role}</p>
                  </div>
                </div>
              </article>
            );
          })}
          </div>

          {hiddenReviewCount > 0 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface text-sm font-semibold hover:border-primary hover:text-primary hover:bg-surface-container-low transition-all shadow-sm whitespace-nowrap"
              >
                <span>
                  {showAllReviews
                    ? 'Show Less'
                    : `See More (${hiddenReviewCount} More ${hiddenReviewCount === 1 ? 'Review' : 'Reviews'})`}
                </span>
                {showAllReviews ? (
                  <ChevronUp className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Guest Feedback Form */}
        <div
          ref={formRef}
          className="p-7 sm:p-10 rounded-3xl bg-surface-container-lowest shadow-md border border-surface-container/60"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[11px] text-primary uppercase tracking-[0.18em] font-bold">
                Your Feedback Matters
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-on-surface leading-tight tracking-tight">
                Tell Us How Your Visit Went
              </h3>
              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                Loved a dish or have a suggestion to help us improve? Share a quick review below
                — your note appears right in our guest reviews above.
              </p>
              <p className="text-xs text-on-surface-variant/80 pt-1">
                Reviews submitted here are saved locally in this browser.
              </p>
            </div>

            <div className="lg:col-span-8">
              {submitted ? (
                <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-base font-semibold text-on-surface">
                        Thank you for your feedback!
                      </p>
                      <p className="text-sm text-on-surface-variant mt-0.5">
                        Your review has been added to the guest reviews section above.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-full bg-on-surface text-surface text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Write Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Star Rating Picker */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-on-surface block">
                      How would you rate Batido&apos;s?
                    </span>
                    <div
                      className="flex flex-wrap items-center gap-3"
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      <div className="flex items-center gap-1" role="group" aria-label="Star rating">
                        {[1, 2, 3, 4, 5].map((value) => {
                          const filled = value <= activeRating;
                          return (
                            <button
                              key={value}
                              type="button"
                              aria-label={`Rate ${value} out of 5 stars`}
                              aria-pressed={rating === value}
                              onMouseEnter={() => setHoverRating(value)}
                              onClick={() => setRating(value)}
                              className="p-1 rounded-lg hover:scale-110 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                              <Star
                                className={`w-7 h-7 transition-colors ${
                                  filled
                                    ? 'fill-secondary text-secondary'
                                    : 'text-surface-dim fill-transparent'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                      <span className="text-xs font-semibold text-on-surface-variant">
                        {activeRating}/5 — {RATING_LABELS[activeRating]}
                      </span>
                    </div>
                  </div>

                  {/* Name & Visit Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="fb-name" className="text-xs font-semibold text-on-surface">
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="fb-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Priya Verma"
                        maxLength={80}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/60"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="fb-visit" className="text-xs font-semibold text-on-surface">
                        Visit Type
                      </label>
                      <select
                        id="fb-visit"
                        value={visitType}
                        onChange={(e) => setVisitType(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        {VISIT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Feedback Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="fb-comment" className="text-xs font-semibold text-on-surface">
                      Your Feedback
                    </label>
                    <textarea
                      id="fb-comment"
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Tell us about your favourite dish, staff service, or anything we can do better..."
                      maxLength={400}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/60 resize-y"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-error bg-error-container/50 px-4 py-2.5 rounded-lg"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="px-7 py-3 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/25 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                      Post My Feedback
                    </button>
                    <span className="text-xs text-on-surface-variant tabular-nums">
                      {comment.length}/400 characters
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
