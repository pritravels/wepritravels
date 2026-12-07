import { useMemo, useState } from 'react';
import {
  Camera,
  Edit3,
  Expand,
  Images,
  LogIn,
  LogOut,
  MapPin,
  MessageSquarePlus,
  ShieldCheck,
  Star,
  Trash2,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import { useCommunityContent } from '../hooks/useCommunityContent';
import {
  createCustomerGalleryItem,
  createReview,
  deleteCustomerGalleryItem,
  deleteReview,
  updateCustomerGalleryItem,
  updateReview,
  type CustomerGalleryInput,
  type CustomerGalleryItem,
  type GuestReview,
  type ReviewInput,
} from '../services/communityService';
import { CustomerPhotoEditorModal, ReviewEditorModal } from './CommunityModals';
import { GalleryLightbox, type LightboxPhoto } from './GalleryLightbox';
import { ResilientImage } from './ResilientImage';

function formatReviewDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function GuestStoriesSection() {
  const { user, isAdmin, authLoading, signInWithGoogle, signOutUser } = useFirebase();
  const { reviews, customerGallery, loading, error } = useCommunityContent();

  // "Second touch" switches from Reviews view to Past Customers Gallery view
  const [activeTab, setActiveTab] = useState<'reviews' | 'customers-gallery'>('reviews');

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<GuestReview | null>(null);
  const [confirmDeleteReviewId, setConfirmDeleteReviewId] = useState<string | null>(null);

  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [editingGalleryItem, setEditingGalleryItem] = useState<CustomerGalleryItem | null>(null);
  const [confirmDeleteGalleryId, setConfirmDeleteGalleryId] = useState<string | null>(null);

  const [lightboxPhotos, setLightboxPhotos] = useState<LightboxPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const canModify = (authorUid: string) => {
    if (!user) return false;
    return isAdmin || user.uid === authorUid;
  };

  const customerLightboxPhotos = useMemo<LightboxPhoto[]>(
    () =>
      customerGallery.map((item) => ({
        id: item.id,
        title: item.customerName,
        location: item.tripLocation,
        category: 'Past Customers Gallery',
        image: item.imageData,
        alt: `${item.customerName} in ${item.tripLocation}`,
      })),
    [customerGallery]
  );

  const handleReviewSubmit = async (input: ReviewInput, editingId: string | null) => {
    if (editingId) {
      await updateReview(editingId, input);
    } else {
      await createReview(input);
    }
  };

  const handleGallerySubmit = async (input: CustomerGalleryInput, editingId: string | null) => {
    if (editingId) {
      await updateCustomerGalleryItem(editingId, input);
    } else {
      await createCustomerGalleryItem(input);
    }
  };

  const openReviewPhotoLightbox = (review: GuestReview, startIdx: number) => {
    const photos: LightboxPhoto[] = review.photos.map((src, idx) => ({
      id: `${review.id}-${idx}`,
      title: `${review.guestName} — ${review.itinerary}`,
      location: 'PRI Travels Guest Review',
      category: `${review.rating} / 5 Stars`,
      image: src,
      alt: `Photo ${idx + 1} from ${review.guestName}`,
    }));
    setLightboxPhotos(photos);
    setLightboxIndex(startIdx);
  };

  const openCustomerGalleryLightbox = (startIdx: number) => {
    setLightboxPhotos(customerLightboxPhotos);
    setLightboxIndex(startIdx);
  };

  return (
    <section id="guest-reviews" className="bg-warm-sand py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        {/* Header & Account Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              Real Traveller Stories
            </span>
            <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
              {activeTab === 'reviews' ? 'Traveller Reviews' : 'Past Customers Gallery'}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-warm">
              {activeTab === 'reviews'
                ? 'Verified experiences, comments, and trip photographs shared by our guests. Add your own review or switch to the Past Customers Gallery.'
                : 'Memorable Sri Lankan moments with past PRI Travels guests. Add, edit, or update customer photos and captions anytime.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user ? (
              <div className="inline-flex items-center gap-2.5 rounded-full bg-light-surface border border-light-outline-variant px-4 py-2">
                <span className="font-body text-[13px] text-light-primary font-medium truncate max-w-[180px]">
                  {user.displayName || user.email}
                </span>
                {isAdmin && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-light-secondary/15 text-light-secondary px-2 py-0.5 font-label text-[11px] font-semibold">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                    Admin
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  aria-label="Sign out"
                  className="text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-2 rounded-full border border-light-primary bg-light-surface text-light-primary px-4 py-2.5 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>{authLoading ? 'Signing in...' : 'Sign in to Add / Edit'}</span>
              </button>
            )}

            {activeTab === 'reviews' ? (
              <button
                type="button"
                onClick={() => {
                  setEditingReview(null);
                  setReviewModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                <span>Add Your Review</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setEditingGalleryItem(null);
                  setGalleryModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Add Customer Photo</span>
              </button>
            )}
          </div>
        </div>

        {/* Two-Touch Switcher: Reviews <-> Past Customers Gallery */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div
            role="tablist"
            aria-label="Guest reviews and past customers gallery"
            className="inline-flex flex-wrap items-center gap-2 bg-light-surface rounded-full p-1.5 border border-light-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'reviews'}
              onClick={() => setActiveTab('reviews')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                activeTab === 'reviews'
                  ? 'bg-deep-ocean-blue text-white'
                  : 'text-light-primary hover:bg-light-primary-container'
              }`}
            >
              <Star className="w-4 h-4" aria-hidden="true" />
              <span>Guest Reviews ({reviews.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'customers-gallery'}
              onClick={() => setActiveTab('customers-gallery')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                activeTab === 'customers-gallery'
                  ? 'bg-deep-ocean-blue text-white'
                  : 'text-light-primary hover:bg-light-primary-container'
              }`}
            >
              <Images className="w-4 h-4" aria-hidden="true" />
              <span>Past Customers Gallery ({customerGallery.length})</span>
            </button>
          </div>

          {activeTab === 'reviews' ? (
            <button
              type="button"
              onClick={() => setActiveTab('customers-gallery')}
              className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-light-secondary hover:underline cursor-pointer"
            >
              <Images className="w-4 h-4" aria-hidden="true" />
              <span>See Past Customers Gallery</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-light-secondary hover:underline cursor-pointer"
            >
              <Star className="w-4 h-4" aria-hidden="true" />
              <span>Back to Traveller Reviews</span>
            </button>
          )}
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 font-body text-[14px] text-red-700">
            {error}
          </div>
        )}

        {/* TAB 1: GUEST REVIEWS */}
        {activeTab === 'reviews' && (
          <>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-60 rounded-2xl bg-light-surface border border-light-outline-variant animate-pulse"
                  />
                ))}
              </div>
            ) : reviews.length === 0 ? (
              <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-10 text-center flex flex-col items-center gap-4">
                <span className="w-14 h-14 rounded-full bg-light-secondary/10 text-light-secondary flex items-center justify-center">
                  <MessageSquarePlus className="w-7 h-7" aria-hidden="true" />
                </span>
                <div className="max-w-md flex flex-col gap-1.5">
                  <h3 className="font-headline text-[22px] font-semibold text-light-primary">
                    Be the First to Share Your PRI Travels Story
                  </h3>
                  <p className="font-body text-[14px] text-light-on-surface-variant">
                    No traveller reviews have been posted yet. Add your real review, comments, and trip pictures anytime.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingReview(null);
                      setReviewModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-6 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                    <span>Write a Review</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('customers-gallery')}
                    className="inline-flex items-center gap-2 rounded-full border border-light-primary text-light-primary px-6 py-2.5 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    <Images className="w-4 h-4" aria-hidden="true" />
                    <span>See Past Customers Gallery</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {reviews.map((review) => {
                  const editable = canModify(review.authorUid);
                  const isConfirmingDelete = confirmDeleteReviewId === review.id;
                  return (
                    <article
                      key={review.id}
                      className="bg-light-surface rounded-2xl p-6 border border-light-outline-variant shadow-sm flex flex-col justify-between gap-4 h-full"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5" aria-label={`Rated ${review.rating} out of 5`}>
                            {[1, 2, 3, 4, 5].map((starIdx) => (
                              <Star
                                key={starIdx}
                                className={`w-4 h-4 ${
                                  starIdx <= review.rating
                                    ? 'fill-sunset-gold text-sunset-gold'
                                    : 'text-light-outline-variant'
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <span className="font-body text-[12px] text-light-on-surface-variant">
                            {formatReviewDate(review.createdAtMs)}
                          </span>
                        </div>

                        <span className="w-fit inline-flex items-center rounded-full bg-light-tertiary-container text-light-on-tertiary-container px-3 py-1 font-label text-[12px] font-semibold">
                          {review.itinerary}
                        </span>

                        <p className="font-body text-[15px] leading-[24px] text-light-on-surface-warm whitespace-pre-line">
                          &ldquo;{review.comment}&rdquo;
                        </p>

                        {review.photos.length > 0 && (
                          <div
                            className={`grid gap-2 pt-1 ${
                              review.photos.length === 1
                                ? 'grid-cols-1'
                                : review.photos.length === 2
                                ? 'grid-cols-2'
                                : 'grid-cols-3'
                            }`}
                          >
                            {review.photos.map((photoSrc, idx) => (
                              <button
                                key={`${review.id}-img-${idx}`}
                                type="button"
                                onClick={() => openReviewPhotoLightbox(review, idx)}
                                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-light-outline-variant cursor-pointer"
                              >
                                <ResilientImage
                                  src={photoSrc}
                                  alt={`${review.guestName} Sri Lanka trip photo ${idx + 1}`}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                />
                                <span className="absolute inset-0 bg-deep-ocean-blue/0 group-hover:bg-deep-ocean-blue/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                  <Expand className="w-4 h-4 text-white" aria-hidden="true" />
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {review.authorPhotoUrl ? (
                            <img
                              src={review.authorPhotoUrl}
                              alt=""
                              className="w-8 h-8 rounded-full object-cover shrink-0 border border-light-outline-variant"
                            />
                          ) : (
                            <span className="w-8 h-8 rounded-full bg-deep-ocean-blue text-white font-label text-[12px] font-semibold flex items-center justify-center shrink-0">
                              {review.guestName.charAt(0).toUpperCase()}
                            </span>
                          )}
                          <p className="font-title text-[15px] font-semibold text-light-primary truncate">
                            {review.guestName}
                          </p>
                        </div>

                        {editable && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isConfirmingDelete ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    void deleteReview(review.id);
                                    setConfirmDeleteReviewId(null);
                                  }}
                                  className="rounded-full bg-red-600 text-white px-2.5 py-1 font-label text-[11px] font-semibold hover:bg-red-700 cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteReviewId(null)}
                                  className="rounded-full border border-light-outline-variant px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-surface-variant cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingReview(review);
                                    setReviewModalOpen(true);
                                  }}
                                  aria-label={`Edit review by ${review.guestName}`}
                                  className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant px-2.5 py-1 font-label text-[11px] font-semibold text-light-primary hover:bg-light-primary-container cursor-pointer"
                                >
                                  <Edit3 className="w-3 h-3" aria-hidden="true" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteReviewId(review.id)}
                                  aria-label={`Delete review by ${review.guestName}`}
                                  className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-light-outline-variant text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* TAB 2 (SECOND TOUCH): PAST CUSTOMERS GALLERY */}
        {activeTab === 'customers-gallery' && (
          <>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-64 rounded-2xl bg-light-surface border border-light-outline-variant animate-pulse"
                  />
                ))}
              </div>
            ) : customerGallery.length === 0 ? (
              <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-10 text-center flex flex-col items-center gap-4">
                <span className="w-14 h-14 rounded-full bg-light-secondary/10 text-light-secondary flex items-center justify-center">
                  <Camera className="w-7 h-7" aria-hidden="true" />
                </span>
                <div className="max-w-md flex flex-col gap-1.5">
                  <h3 className="font-headline text-[22px] font-semibold text-light-primary">
                    Past Customers Gallery
                  </h3>
                  <p className="font-body text-[14px] text-light-on-surface-variant">
                    Add real photographs of happy PRI Travels guests across Sri Lanka. Photos and captions can be added or edited at any time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingGalleryItem(null);
                    setGalleryModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-6 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  <span>Add First Customer Photo</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {customerGallery.map((item, idx) => {
                  const editable = canModify(item.authorUid);
                  const isConfirmingDelete = confirmDeleteGalleryId === item.id;
                  return (
                    <article
                      key={item.id}
                      className="group bg-light-surface rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm flex flex-col justify-between"
                    >
                      <button
                        type="button"
                        onClick={() => openCustomerGalleryLightbox(idx)}
                        className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                      >
                        <ResilientImage
                          src={item.imageData}
                          alt={`${item.customerName} — ${item.tripLocation}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-deep-ocean-blue/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Expand className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <h3 className="font-headline text-[18px] font-semibold text-light-primary">
                            {item.customerName}
                          </h3>
                          <p className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-light-secondary">
                            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{item.tripLocation}</span>
                          </p>
                          {item.caption && (
                            <p className="mt-1 font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                              {item.caption}
                            </p>
                          )}
                        </div>

                        {editable && (
                          <div className="pt-3 border-t border-light-outline-variant flex items-center justify-end gap-2">
                            {isConfirmingDelete ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    void deleteCustomerGalleryItem(item.id);
                                    setConfirmDeleteGalleryId(null);
                                  }}
                                  className="rounded-full bg-red-600 text-white px-3 py-1 font-label text-[12px] font-semibold hover:bg-red-700 cursor-pointer"
                                >
                                  Confirm Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteGalleryId(null)}
                                  className="rounded-full border border-light-outline-variant px-3 py-1 font-label text-[12px] font-semibold text-light-on-surface-variant cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingGalleryItem(item);
                                    setGalleryModalOpen(true);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant px-3 py-1 font-label text-[12px] font-semibold text-light-primary hover:bg-light-primary-container cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteGalleryId(item.id)}
                                  aria-label={`Delete photo of ${item.customerName}`}
                                  className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant px-3 py-1 font-label text-[12px] font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Delete</span>
                                </button>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      <ReviewEditorModal
        isOpen={reviewModalOpen}
        initialReview={editingReview}
        onClose={() => {
          setReviewModalOpen(false);
          setEditingReview(null);
        }}
        onSubmit={handleReviewSubmit}
      />

      <CustomerPhotoEditorModal
        isOpen={galleryModalOpen}
        initialItem={editingGalleryItem}
        onClose={() => {
          setGalleryModalOpen(false);
          setEditingGalleryItem(null);
        }}
        onSubmit={handleGallerySubmit}
      />

      <GalleryLightbox
        photos={lightboxPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
