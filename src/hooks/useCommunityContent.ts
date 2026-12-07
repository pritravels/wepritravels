import { useCallback, useEffect, useState } from 'react';
import { useFirebase } from '../contexts/FirebaseContext';
import {
  fetchCustomerGallery,
  fetchPublishedReviews,
  subscribeCustomerGallery,
  subscribePublishedReviews,
  type CustomerGalleryItem,
  type GuestReview,
} from '../services/communityService';

export function useCommunityContent() {
  const { authReady, user } = useFirebase();
  const [reviews, setReviews] = useState<GuestReview[]>([]);
  const [customerGallery, setCustomerGallery] = useState<CustomerGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOnce = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [revList, galList] = await Promise.all([
        fetchPublishedReviews(),
        fetchCustomerGallery(),
      ]);
      setReviews(revList);
      setCustomerGallery(galList);
    } catch (err) {
      setError(
        err instanceof Error
          ? 'Unable to load guest reviews and past customer photos right now.'
          : 'Unable to load content.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const uid = user?.uid ?? null;

  useEffect(() => {
    if (!authReady) return;

    if (!uid) {
      void loadOnce();
      return;
    }

    setLoading(true);
    setError(null);

    let reviewsReady = false;
    let galleryReady = false;
    const markReady = () => {
      if (reviewsReady && galleryReady) {
        setLoading(false);
      }
    };

    const unsubReviews = subscribePublishedReviews((items) => {
      setReviews(items);
      reviewsReady = true;
      markReady();
    });

    const unsubGallery = subscribeCustomerGallery((items) => {
      setCustomerGallery(items);
      galleryReady = true;
      markReady();
    });

    return () => {
      unsubReviews();
      unsubGallery();
    };
  }, [authReady, uid, loadOnce]);

  return {
    reviews,
    customerGallery,
    loading,
    error,
    refresh: loadOnce,
  };
}
