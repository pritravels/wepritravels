import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, Link2, Loader2, LogIn, Star, Trash2, X } from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import {
  GALLERY_LIMITS,
  REVIEW_LIMITS,
  type CustomerGalleryInput,
  type CustomerGalleryItem,
  type GuestReview,
  type ReviewInput,
} from '../services/communityService';
import { compressImageFile, isValidImageInput } from '../utils/imageCompression';
import { ResilientImage } from './ResilientImage';

interface ReviewEditorModalProps {
  isOpen: boolean;
  initialReview: GuestReview | null;
  onClose: () => void;
  onSubmit: (input: ReviewInput, editingId: string | null) => Promise<void>;
}

export function ReviewEditorModal({
  isOpen,
  initialReview,
  onClose,
  onSubmit,
}: ReviewEditorModalProps) {
  const { user, signInWithGoogle, authLoading, authError } = useFirebase();

  const [guestName, setGuestName] = useState('');
  const [itinerary, setItinerary] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setFormError(null);
    setPhotoUrlInput('');
    if (initialReview) {
      setGuestName(initialReview.guestName);
      setItinerary(initialReview.itinerary);
      setRating(initialReview.rating);
      setComment(initialReview.comment);
      setPhotos(initialReview.photos);
    } else {
      setGuestName(user?.displayName || '');
      setItinerary('');
      setRating(5);
      setComment('');
      setPhotos([]);
    }
  }, [isOpen, initialReview, user?.displayName]);

  if (!isOpen) return null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setFormError(null);
    setUploadingPhoto(true);
    try {
      const remaining = REVIEW_LIMITS.MAX_PHOTOS - photos.length;
      const selected = Array.from(files).slice(0, remaining);
      const compressedList: string[] = [];
      for (const file of selected) {
        const compressed = await compressImageFile(file, {
          maxDimension: 900,
          maxChars: 195000,
        });
        compressedList.push(compressed);
      }
      setPhotos((prev) => [...prev, ...compressedList].slice(0, REVIEW_LIMITS.MAX_PHOTOS));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleAddUrlPhoto = () => {
    const trimmed = photoUrlInput.trim();
    if (!trimmed) return;
    if (!isValidImageInput(trimmed, REVIEW_LIMITS.MAX_PHOTO_CHARS)) {
      setFormError('Please enter a valid https:// image URL.');
      return;
    }
    if (photos.length >= REVIEW_LIMITS.MAX_PHOTOS) {
      setFormError(`You can attach up to ${REVIEW_LIMITS.MAX_PHOTOS} photos per review.`);
      return;
    }
    setFormError(null);
    setPhotos((prev) => [...prev, trimmed]);
    setPhotoUrlInput('');
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!user) {
      setFormError('Please sign in with Google first to publish your review.');
      return;
    }

    setSaving(true);
    try {
      await onSubmit(
        {
          guestName,
          itinerary,
          rating,
          comment,
          photos,
        },
        initialReview ? initialReview.id : null
      );
      onClose();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not save review.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initialReview ? 'Edit Traveller Review' : 'Add Traveller Review'}
      className="fixed inset-0 z-50 bg-deep-ocean-blue/80 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="max-w-xl w-full bg-light-surface rounded-2xl border border-light-outline-variant shadow-2xl p-6 sm:p-8 my-auto flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              {initialReview ? 'Update Review' : 'Share Your Journey'}
            </span>
            <h3 className="font-headline text-[24px] font-bold text-light-primary mt-0.5">
              {initialReview ? 'Edit Your Review' : 'Add Your PRI Travels Review'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review modal"
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-primary-container flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!user && (
          <div className="rounded-xl bg-light-primary-container border border-light-outline-variant p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-body text-[13px] text-light-on-primary-container">
              Sign in with Google to publish a review and edit or remove it anytime.
            </p>
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void signInWithGoogle()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-white px-4 py-2 font-label text-[13px] font-semibold hover:bg-emerald-700 transition-colors shrink-0 cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{authLoading ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>
          </div>
        )}

        {(authError || formError) && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 font-body text-[13px] text-red-700">
            {formError || authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Your Name *
              </span>
              <input
                type="text"
                required
                minLength={REVIEW_LIMITS.MIN_GUEST_NAME}
                maxLength={REVIEW_LIMITS.MAX_GUEST_NAME}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g., Sarah & Mark"
                className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Tour / Experience *
              </span>
              <input
                type="text"
                required
                minLength={REVIEW_LIMITS.MIN_ITINERARY}
                maxLength={REVIEW_LIMITS.MAX_ITINERARY}
                value={itinerary}
                onChange={(e) => setItinerary(e.target.value)}
                placeholder="e.g., Ambalangoda Homestay & Madu River"
                className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
              />
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-light-primary">
              Rating *
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((starValue) => (
                <button
                  key={starValue}
                  type="button"
                  onClick={() => setRating(starValue)}
                  aria-label={`Rate ${starValue} out of 5 stars`}
                  className="p-1 cursor-pointer transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-6 h-6 ${
                      starValue <= rating
                        ? 'fill-sunset-gold text-sunset-gold'
                        : 'text-light-outline-variant'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 font-label text-[12px] font-semibold text-light-on-surface-variant">
                {rating} / 5
              </span>
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-light-primary">
              Your Comments *
            </span>
            <textarea
              rows={4}
              required
              minLength={REVIEW_LIMITS.MIN_COMMENT}
              maxLength={REVIEW_LIMITS.MAX_COMMENT}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share what stood out during your Sri Lankan trip with PRI Travels..."
              className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
            />
            <span className="font-body text-[11px] text-light-on-surface-variant text-right">
              {comment.length} / {REVIEW_LIMITS.MAX_COMMENT}
            </span>
          </label>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Trip Pictures (optional, up to {REVIEW_LIMITS.MAX_PHOTOS})
              </span>
              {photos.length < REVIEW_LIMITS.MAX_PHOTOS && (
                <label className="inline-flex items-center gap-1.5 rounded-full border border-light-secondary text-light-secondary px-3.5 py-1.5 font-label text-[12px] font-semibold hover:bg-light-secondary/10 transition-colors cursor-pointer">
                  {uploadingPhoto ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{uploadingPhoto ? 'Processing...' : 'Upload Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploadingPhoto}
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              )}
            </div>

            {photos.length < REVIEW_LIMITS.MAX_PHOTOS && (
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Link2
                    className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-light-outline pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="url"
                    value={photoUrlInput}
                    onChange={(e) => setPhotoUrlInput(e.target.value)}
                    placeholder="Or paste an https:// photo link"
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-9 pr-3 py-2 font-body text-[13px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddUrlPhoto}
                  className="rounded-xl border border-light-primary text-light-primary px-3.5 py-2 font-label text-[12px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer shrink-0"
                >
                  Add Link
                </button>
              </div>
            )}

            {photos.length > 0 && (
              <div className="grid grid-cols-3 gap-3 pt-1">
                {photos.map((photoSrc, idx) => (
                  <div
                    key={`${idx}-${photoSrc.slice(0, 24)}`}
                    className="relative aspect-[4/3] rounded-xl overflow-hidden border border-light-outline-variant"
                  >
                    <ResilientImage
                      src={photoSrc}
                      alt={`Uploaded review photo ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(idx)}
                      aria-label={`Remove photo ${idx + 1}`}
                      className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-deep-ocean-blue/85 text-white hover:bg-red-600 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-light-outline-variant text-light-on-surface-variant px-5 py-2.5 font-label text-[13px] font-semibold hover:bg-light-surface-container-low cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploadingPhoto || !user}
              className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-6 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{saving ? 'Saving...' : initialReview ? 'Save Changes' : 'Publish Review'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface CustomerPhotoEditorModalProps {
  isOpen: boolean;
  initialItem: CustomerGalleryItem | null;
  onClose: () => void;
  onSubmit: (input: CustomerGalleryInput, editingId: string | null) => Promise<void>;
}

export function CustomerPhotoEditorModal({
  isOpen,
  initialItem,
  onClose,
  onSubmit,
}: CustomerPhotoEditorModalProps) {
  const { user, signInWithGoogle, authLoading, authError } = useFirebase();

  const [customerName, setCustomerName] = useState('');
  const [tripLocation, setTripLocation] = useState('');
  const [caption, setCaption] = useState('');
  const [imageData, setImageData] = useState('');
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setFormError(null);
    setPhotoUrlInput('');
    if (initialItem) {
      setCustomerName(initialItem.customerName);
      setTripLocation(initialItem.tripLocation);
      setCaption(initialItem.caption);
      setImageData(initialItem.imageData);
    } else {
      setCustomerName('');
      setTripLocation('');
      setCaption('');
      setImageData('');
    }
  }, [isOpen, initialItem]);

  if (!isOpen) return null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError(null);
    setUploadingPhoto(true);
    try {
      const compressed = await compressImageFile(file, {
        maxDimension: 1080,
        maxChars: 310000,
      });
      setImageData(compressed);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleApplyUrl = () => {
    const trimmed = photoUrlInput.trim();
    if (!trimmed) return;
    if (!isValidImageInput(trimmed, GALLERY_LIMITS.MAX_IMAGE_CHARS)) {
      setFormError('Please enter a valid https:// photo URL.');
      return;
    }
    setFormError(null);
    setImageData(trimmed);
    setPhotoUrlInput('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!user) {
      setFormError('Please sign in with Google first to save customer gallery photos.');
      return;
    }

    if (!imageData.trim()) {
      setFormError('Please upload a customer photo or add an image link.');
      return;
    }

    setSaving(true);
    try {
      await onSubmit(
        {
          customerName,
          tripLocation,
          caption,
          imageData,
        },
        initialItem ? initialItem.id : null
      );
      onClose();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not save customer photo.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initialItem ? 'Edit Past Customer Photo' : 'Add Past Customer Photo'}
      className="fixed inset-0 z-50 bg-deep-ocean-blue/80 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="max-w-xl w-full bg-light-surface rounded-2xl border border-light-outline-variant shadow-2xl p-6 sm:p-8 my-auto flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              Past Customers Gallery
            </span>
            <h3 className="font-headline text-[24px] font-bold text-light-primary mt-0.5">
              {initialItem ? 'Edit Customer Photo' : 'Add Past Customer Photo'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customer photo modal"
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-primary-container flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!user && (
          <div className="rounded-xl bg-light-primary-container border border-light-outline-variant p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-body text-[13px] text-light-on-primary-container">
              Sign in with Google to add or edit Past Customers Gallery photos anytime.
            </p>
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void signInWithGoogle()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-white px-4 py-2 font-label text-[13px] font-semibold hover:bg-emerald-700 transition-colors shrink-0 cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{authLoading ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>
          </div>
        )}

        {(authError || formError) && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 font-body text-[13px] text-red-700">
            {formError || authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Customer / Guest Name *
              </span>
              <input
                type="text"
                required
                minLength={GALLERY_LIMITS.MIN_CUSTOMER_NAME}
                maxLength={GALLERY_LIMITS.MAX_CUSTOMER_NAME}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Thomas & Elena"
                className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Trip / Location *
              </span>
              <input
                type="text"
                required
                minLength={GALLERY_LIMITS.MIN_TRIP_LOCATION}
                maxLength={GALLERY_LIMITS.MAX_TRIP_LOCATION}
                value={tripLocation}
                onChange={(e) => setTripLocation(e.target.value)}
                placeholder="e.g., Madu River & Ambalangoda"
                className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-light-primary">
              Caption / Memory (optional)
            </span>
            <textarea
              rows={3}
              maxLength={GALLERY_LIMITS.MAX_CAPTION}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="A brief note about this moment with our guests..."
              className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
            />
          </label>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Customer Photo *
              </span>
              <label className="inline-flex items-center gap-1.5 rounded-full border border-light-secondary text-light-secondary px-3.5 py-1.5 font-label text-[12px] font-semibold hover:bg-light-secondary/10 transition-colors cursor-pointer">
                {uploadingPhoto ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{uploadingPhoto ? 'Processing...' : imageData ? 'Replace Photo' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingPhoto}
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Link2
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-light-outline pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="url"
                  value={photoUrlInput}
                  onChange={(e) => setPhotoUrlInput(e.target.value)}
                  placeholder="Or paste an https:// photo link"
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-9 pr-3 py-2 font-body text-[13px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyUrl}
                className="rounded-xl border border-light-primary text-light-primary px-3.5 py-2 font-label text-[12px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer shrink-0"
              >
                Use Link
              </button>
            </div>

            {imageData && (
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-light-outline-variant mt-1">
                <ResilientImage
                  src={imageData}
                  alt="Past customer gallery preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImageData('')}
                  aria-label="Remove customer photo"
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-deep-ocean-blue/85 text-white hover:bg-red-600 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-light-outline-variant text-light-on-surface-variant px-5 py-2.5 font-label text-[13px] font-semibold hover:bg-light-surface-container-low cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploadingPhoto || !user}
              className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-6 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{saving ? 'Saving...' : initialItem ? 'Save Changes' : 'Add to Gallery'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
