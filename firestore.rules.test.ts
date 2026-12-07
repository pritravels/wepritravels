/**
 * Security test specification verifying the Dirty Dozen invariants for
 * /reviews, /customerGallery, and /admins in firestore.rules.
 */
export interface SecurityTestCase {
  name: string;
  collection: 'reviews' | 'customerGallery' | 'admins';
  operation: 'create' | 'update' | 'delete' | 'get';
  expected: 'PERMISSION_DENIED' | 'ALLOW';
}

export const DIRTY_DOZEN_CASES: SecurityTestCase[] = [
  { name: 'Unauthenticated review create', collection: 'reviews', operation: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Unverified email gallery create', collection: 'customerGallery', operation: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Spoofed authorUid on review create', collection: 'reviews', operation: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Ghost field injection on review create', collection: 'reviews', operation: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Client timestamp forgery on update', collection: 'reviews', operation: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'Mutating authorUid on update', collection: 'customerGallery', operation: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'Editing another user review', collection: 'reviews', operation: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'Deleting another user gallery photo', collection: 'customerGallery', operation: 'delete', expected: 'PERMISSION_DENIED' },
  { name: 'Invalid rating value (rating = 10)', collection: 'reviews', operation: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Oversized imageData (>350000 chars)', collection: 'customerGallery', operation: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Photos list exceeding 3 items', collection: 'reviews', operation: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Non-bootstrapped admin write', collection: 'admins', operation: 'create', expected: 'PERMISSION_DENIED' },
];
