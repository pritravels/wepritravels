import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
export const REVIEW_LIMITS = {
  MIN_GUEST_NAME: 2,
  MAX_GUEST_NAME: 80,
  MIN_ITINERARY: 2,
  MAX_ITINERARY: 100,
  MIN_COMMENT: 5,
  MAX_COMMENT: 1200,
  MAX_PHOTOS: 3,
  MAX_PHOTO_CHARS: 220000,
  MAX_AUTHOR_PHOTO_CHARS: 500,
} as const;

export const GALLERY_LIMITS = {
  MIN_CUSTOMER_NAME: 2,
  MAX_CUSTOMER_NAME: 80,
  MIN_TRIP_LOCATION: 2,
  MAX_TRIP_LOCATION: 100,
  MAX_CAPTION: 500,
  MIN_IMAGE_CHARS: 10,
  MAX_IMAGE_CHARS: 350000,
} as const;

export interface GuestReview {
  id: string;
  guestName: string;
  itinerary: string;
  rating: number;
  comment: string;
  photos: string[];
  authorUid: string;
  authorPhotoUrl?: string;
  isPublished: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface CustomerGalleryItem {
  id: string;
  customerName: string;
  tripLocation: string;
  caption: string;
  imageData: string;
  authorUid: string;
  isPublished: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ReviewInput {
  guestName: string;
  itinerary: string;
  rating: number;
  comment: string;
  photos: string[];
}

export interface CustomerGalleryInput {
  customerName: string;
  tripLocation: string;
  caption: string;
  imageData: string;
}

function timestampToMs(ts: unknown): number {
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as Timestamp).toMillis === 'function') {
    return (ts as Timestamp).toMillis();
  }
  return Date.now();
}

function mapReviewDoc(id: string, data: Record<string, unknown>): GuestReview {
  return {
    id,
    guestName: typeof data.guestName === 'string' ? data.guestName : 'Traveller',
    itinerary: typeof data.itinerary === 'string' ? data.itinerary : 'Sri Lanka Tour',
    rating: typeof data.rating === 'number' ? data.rating : 5,
    comment: typeof data.comment === 'string' ? data.comment : '',
    photos: Array.isArray(data.photos)
      ? data.photos.filter((p): p is string => typeof p === 'string').slice(0, REVIEW_LIMITS.MAX_PHOTOS)
      : [],
    authorUid: typeof data.authorUid === 'string' ? data.authorUid : '',
    authorPhotoUrl: typeof data.authorPhotoUrl === 'string' ? data.authorPhotoUrl : undefined,
    isPublished: Boolean(data.isPublished),
    createdAtMs: timestampToMs(data.createdAt),
    updatedAtMs: timestampToMs(data.updatedAt),
  };
}

function mapGalleryDoc(id: string, data: Record<string, unknown>): CustomerGalleryItem {
  return {
    id,
    customerName: typeof data.customerName === 'string' ? data.customerName : 'PRI Travels Guest',
    tripLocation: typeof data.tripLocation === 'string' ? data.tripLocation : 'Sri Lanka',
    caption: typeof data.caption === 'string' ? data.caption : '',
    imageData: typeof data.imageData === 'string' ? data.imageData : '',
    authorUid: typeof data.authorUid === 'string' ? data.authorUid : '',
    isPublished: Boolean(data.isPublished),
    createdAtMs: timestampToMs(data.createdAt),
    updatedAtMs: timestampToMs(data.updatedAt),
  };
}

function sanitizeReviewInput(input: ReviewInput): {
  guestName: string;
  itinerary: string;
  rating: number;
  comment: string;
  photos: string[];
} {
  const guestName = input.guestName.trim().slice(0, REVIEW_LIMITS.MAX_GUEST_NAME);
  const itinerary = input.itinerary.trim().slice(0, REVIEW_LIMITS.MAX_ITINERARY);
  const comment = input.comment.trim().slice(0, REVIEW_LIMITS.MAX_COMMENT);
  const rating = Math.min(5, Math.max(1, Math.round(input.rating)));
  const photos = input.photos
    .map((p) => p.trim())
    .filter((p) => p.length >= 10 && p.length <= REVIEW_LIMITS.MAX_PHOTO_CHARS)
    .slice(0, REVIEW_LIMITS.MAX_PHOTOS);

  if (guestName.length < REVIEW_LIMITS.MIN_GUEST_NAME) {
    throw new Error(`Name must be at least ${REVIEW_LIMITS.MIN_GUEST_NAME} characters.`);
  }
  if (itinerary.length < REVIEW_LIMITS.MIN_ITINERARY) {
    throw new Error(`Trip or destination must be at least ${REVIEW_LIMITS.MIN_ITINERARY} characters.`);
  }
  if (comment.length < REVIEW_LIMITS.MIN_COMMENT) {
    throw new Error(`Review comment must be at least ${REVIEW_LIMITS.MIN_COMMENT} characters.`);
  }

  return { guestName, itinerary, rating, comment, photos };
}

function sanitizeGalleryInput(input: CustomerGalleryInput): {
  customerName: string;
  tripLocation: string;
  caption: string;
  imageData: string;
} {
  const customerName = input.customerName.trim().slice(0, GALLERY_LIMITS.MAX_CUSTOMER_NAME);
  const tripLocation = input.tripLocation.trim().slice(0, GALLERY_LIMITS.MAX_TRIP_LOCATION);
  const caption = input.caption.trim().slice(0, GALLERY_LIMITS.MAX_CAPTION);
  const imageData = input.imageData.trim();

  if (customerName.length < GALLERY_LIMITS.MIN_CUSTOMER_NAME) {
    throw new Error(`Customer name must be at least ${GALLERY_LIMITS.MIN_CUSTOMER_NAME} characters.`);
  }
  if (tripLocation.length < GALLERY_LIMITS.MIN_TRIP_LOCATION) {
    throw new Error(`Trip location must be at least ${GALLERY_LIMITS.MIN_TRIP_LOCATION} characters.`);
  }
  if (
    imageData.length < GALLERY_LIMITS.MIN_IMAGE_CHARS ||
    imageData.length > GALLERY_LIMITS.MAX_IMAGE_CHARS
  ) {
    throw new Error('Please upload a valid photo or paste a valid image URL.');
  }

  return { customerName, tripLocation, caption, imageData };
}

export async function fetchPublishedReviews(): Promise<GuestReview[]> {
  const path = 'reviews';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((d) => mapReviewDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function subscribePublishedReviews(
  onData: (reviews: GuestReview[]) => void
): () => void {
  const path = 'reviews';
  const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => mapReviewDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function createReview(input: ReviewInput): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Please sign in with Google to add a review.');

  const clean = sanitizeReviewInput(input);
  const newRef = doc(collection(db, 'reviews'));
  const path = `reviews/${newRef.id}`;

  const payload: Record<string, unknown> = {
    guestName: clean.guestName,
    itinerary: clean.itinerary,
    rating: clean.rating,
    comment: clean.comment,
    photos: clean.photos,
    authorUid: user.uid,
    isPublished: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (user.photoURL && user.photoURL.length <= REVIEW_LIMITS.MAX_AUTHOR_PHOTO_CHARS) {
    payload.authorPhotoUrl = user.photoURL;
  }

  try {
    await setDoc(newRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateReview(reviewId: string, input: ReviewInput): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Please sign in with Google to edit this review.');

  const clean = sanitizeReviewInput(input);
  const path = `reviews/${reviewId}`;

  try {
    await updateDoc(doc(db, 'reviews', reviewId), {
      guestName: clean.guestName,
      itinerary: clean.itinerary,
      rating: clean.rating,
      comment: clean.comment,
      photos: clean.photos,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteReview(reviewId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Please sign in with Google to delete this review.');

  const path = `reviews/${reviewId}`;
  try {
    await deleteDoc(doc(db, 'reviews', reviewId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchCustomerGallery(): Promise<CustomerGalleryItem[]> {
  const path = 'customerGallery';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((d) => mapGalleryDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function subscribeCustomerGallery(
  onData: (items: CustomerGalleryItem[]) => void
): () => void {
  const path = 'customerGallery';
  const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => mapGalleryDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function createCustomerGalleryItem(input: CustomerGalleryInput): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Please sign in with Google to add a customer photo.');

  const clean = sanitizeGalleryInput(input);
  const newRef = doc(collection(db, 'customerGallery'));
  const path = `customerGallery/${newRef.id}`;

  try {
    await setDoc(newRef, {
      customerName: clean.customerName,
      tripLocation: clean.tripLocation,
      caption: clean.caption,
      imageData: clean.imageData,
      authorUid: user.uid,
      isPublished: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCustomerGalleryItem(
  itemId: string,
  input: CustomerGalleryInput
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Please sign in with Google to edit this photo.');

  const clean = sanitizeGalleryInput(input);
  const path = `customerGallery/${itemId}`;

  try {
    await updateDoc(doc(db, 'customerGallery', itemId), {
      customerName: clean.customerName,
      tripLocation: clean.tripLocation,
      caption: clean.caption,
      imageData: clean.imageData,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCustomerGalleryItem(itemId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Please sign in with Google to delete this photo.');

  const path = `customerGallery/${itemId}`;
  try {
    await deleteDoc(doc(db, 'customerGallery', itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
