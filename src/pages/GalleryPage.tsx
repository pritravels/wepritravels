import { useMemo, useState } from 'react';
import {
  Camera,
  Edit3,
  Expand,
  Images,
  LogIn,
  LogOut,
  MapPin,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import { useCommunityContent } from '../hooks/useCommunityContent';
import {
  createCustomerGalleryItem,
  deleteCustomerGalleryItem,
  updateCustomerGalleryItem,
  type CustomerGalleryInput,
  type CustomerGalleryItem,
} from '../services/communityService';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/priTravelsData';
import { CustomerPhotoEditorModal } from '../components/CommunityModals';
import { GalleryLightbox, type LightboxPhoto } from '../components/GalleryLightbox';
import { ResilientImage } from '../components/ResilientImage';

const GALLERY_CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Coastline & Beaches',
  'Hill Country',
  'Heritage & Temples',
  'Wildlife & Safari',
  'Culinary & Moments',
];

export function GalleryPage() {
  const { user, isAdmin, authLoading, signInWithGoogle, signOutUser } = useFirebase();
  const { customerGallery, loading } = useCommunityContent();

  const [galleryMode, setGalleryMode] = useState<'highlights' | 'past-customers'>('highlights');
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [customerModalOpen, setCustomerModalOpen] = useState(false);
  const [editingCustomerItem, setEditingCustomerItem] = useState<CustomerGalleryItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const visibleHighlightPhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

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

  const activeLightboxPhotos: LightboxPhoto[] =
    galleryMode === 'highlights' ? visibleHighlightPhotos : customerLightboxPhotos;

  const canModify = (authorUid: string) => {
    if (!user) return false;
    return isAdmin || user.uid === authorUid;
  };

  const handleCustomerPhotoSubmit = async (
    input: CustomerGalleryInput,
    editingId: string | null
  ) => {
    if (editingId) {
      await updateCustomerGalleryItem(editingId, input);
    } else {
      await createCustomerGalleryItem(input);
    }
  };

  return (
    <>
      <section className="bg-deep-ocean-blue text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <span className="font-label text-[12px] font-semibold text-sunset-gold uppercase tracking-wider">
            Through Our Lens
          </span>
          <h1 className="font-display text-[34px] lg:text-[48px] leading-[42px] lg:leading-[56px] font-bold text-balance">
            Sri Lanka &amp; Past Customers Gallery
          </h1>
          <p className="font-body text-[16px] lg:text-[18px] leading-[28px] text-sand-50 max-w-2xl">
            Explore sunlit island highlights or switch to the Past Customers Gallery to view, add, and update real traveller memories anytime.
          </p>
        </div>
      </section>

      <section className="bg-warm-sand py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div className="inline-flex flex-wrap items-center gap-2 bg-light-surface rounded-full p-1.5 border border-light-outline-variant">
              <button
                type="button"
                onClick={() => {
                  setGalleryMode('highlights');
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                  galleryMode === 'highlights'
                    ? 'bg-deep-ocean-blue text-white'
                    : 'text-light-primary hover:bg-light-primary-container'
                }`}
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Sri Lanka Highlights ({GALLERY_PHOTOS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setGalleryMode('past-customers');
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                  galleryMode === 'past-customers'
                    ? 'bg-deep-ocean-blue text-white'
                    : 'text-light-primary hover:bg-light-primary-container'
                }`}
              >
                <Images className="w-4 h-4" aria-hidden="true" />
                <span>Past Customers Gallery ({customerGallery.length})</span>
              </button>
            </div>

            {galleryMode === 'past-customers' && (
              <div className="flex flex-wrap items-center gap-3">
                {user ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-light-surface border border-light-outline-variant px-3.5 py-1.5">
                    <span className="font-body text-[12px] text-light-primary font-medium truncate max-w-[160px]">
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
                      className="text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={authLoading}
                    onClick={() => void signInWithGoogle()}
                    className="inline-flex items-center gap-2 rounded-full border border-light-primary bg-light-surface text-light-primary px-4 py-2 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <LogIn className="w-4 h-4" aria-hidden="true" />
                    <span>{authLoading ? 'Signing in...' : 'Sign in to Edit'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setEditingCustomerItem(null);
                    setCustomerModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-5 py-2 font-label text-[13px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  <span>Add Customer Photo</span>
                </button>
              </div>
            )}
          </div>

          {galleryMode === 'highlights' ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                {GALLERY_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedCategory === category
                        ? 'bg-deep-ocean-blue text-white'
                        : 'bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-primary-container'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleHighlightPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group bg-light-surface rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm hover:shadow-lg transition-all duration-200 text-left flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <ResilientImage
                        src={photo.image}
                        alt={photo.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-deep-ocean-blue/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-5 flex flex-col gap-1">
                      <h2 className="font-headline text-[18px] font-semibold text-light-primary">
                        {photo.title}
                      </h2>
                      <p className="inline-flex items-center gap-1.5 font-body text-[13px] text-light-on-surface-variant">
                        <MapPin className="w-3.5 h-3.5 text-light-secondary shrink-0" aria-hidden="true" />
                        <span>{photo.location}</span>
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : loading ? (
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
                <Images className="w-7 h-7" aria-hidden="true" />
              </span>
              <div className="max-w-md flex flex-col gap-1.5">
                <h2 className="font-headline text-[22px] font-semibold text-light-primary">
                  Past Customers Gallery
                </h2>
                <p className="font-body text-[14px] text-light-on-surface-variant">
                  Add real photos of past travellers enjoying Sri Lanka with PRI Travels. Photos and captions are editable anytime.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingCustomerItem(null);
                  setCustomerModalOpen(true);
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
                const isConfirming = confirmDeleteId === item.id;
                return (
                  <article
                    key={item.id}
                    className="group bg-light-surface rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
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
                        <h2 className="font-headline text-[18px] font-semibold text-light-primary">
                          {item.customerName}
                        </h2>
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
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  void deleteCustomerGalleryItem(item.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="rounded-full bg-red-600 text-white px-3 py-1 font-label text-[12px] font-semibold hover:bg-red-700 cursor-pointer"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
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
                                  setEditingCustomerItem(item);
                                  setCustomerModalOpen(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant px-3 py-1 font-label text-[12px] font-semibold text-light-primary hover:bg-light-primary-container cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(item.id)}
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
        </div>
      </section>

      <CustomerPhotoEditorModal
        isOpen={customerModalOpen}
        initialItem={editingCustomerItem}
        onClose={() => {
          setCustomerModalOpen(false);
          setEditingCustomerItem(null);
        }}
        onSubmit={handleCustomerPhotoSubmit}
      />

      <GalleryLightbox
        photos={activeLightboxPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
