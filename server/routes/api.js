import { Router } from 'express';
import { requireAdmin } from '../middleware/auth.js';
import { rateLimit } from '../middleware/rateLimit.js';
import { uploadMiddleware } from '../middleware/upload.js';
import * as auth from '../controllers/authController.js';
import * as tours from '../controllers/tourController.js';
import * as destinations from '../controllers/destinationController.js';
import * as gallery from '../controllers/galleryController.js';
import * as reviews from '../controllers/reviewController.js';
import * as inquiries from '../controllers/inquiryController.js';
import * as settings from '../controllers/settingsController.js';

const router = Router();

// Public health check
router.get('/health', (req, res) => res.json({ status: 'ok', service: 'serene-srilanka-tours' }));

// Public Settings
router.get('/settings', settings.getPublicSettings);

// Public Tours
router.get('/tours', tours.listPublicTours);
router.get('/tours/:slug', tours.getTourBySlug);

// Public Destinations
router.get('/destinations', destinations.listDestinations);
router.get('/destinations/:slug', destinations.getDestinationBySlug);

// Public Gallery
router.get('/gallery', gallery.listGalleryImages);

// Public Reviews
router.get('/reviews', reviews.listPublicReviews);
router.post(
  '/reviews',
  rateLimit({ windowMs: 10 * 60_000, max: 5, keyPrefix: 'review' }),
  uploadMiddleware.single('profileImage'),
  reviews.submitReview
);

// Public Inquiries
router.post(
  '/inquiries/booking',
  rateLimit({ windowMs: 5 * 60_000, max: 12, keyPrefix: 'booking' }),
  inquiries.submitBookingInquiry
);
router.post(
  '/inquiries/contact',
  rateLimit({ windowMs: 5 * 60_000, max: 12, keyPrefix: 'contact' }),
  inquiries.submitContactInquiry
);

// Admin Auth
router.post(
  '/admin/login',
  rateLimit({ windowMs: 10 * 60_000, max: 15, keyPrefix: 'admin-login' }),
  auth.login
);
router.post('/admin/logout', auth.logout);
router.get('/admin/me', requireAdmin, auth.me);
router.post('/admin/change-password', requireAdmin, auth.changePassword);

// Admin Dashboard Stats
router.get('/admin/stats', requireAdmin, inquiries.getDashboardStats);

// Admin Tours
router.get('/admin/tours', requireAdmin, tours.listAdminTours);
router.post(
  '/admin/tours',
  requireAdmin,
  uploadMiddleware.fields([
    { name: 'mainImage', maxCount: 1 },
    { name: 'galleryImages', maxCount: 10 },
  ]),
  tours.createTour
);
router.put(
  '/admin/tours/:id',
  requireAdmin,
  uploadMiddleware.fields([
    { name: 'mainImage', maxCount: 1 },
    { name: 'galleryImages', maxCount: 10 },
  ]),
  tours.updateTour
);
router.delete('/admin/tours/:id', requireAdmin, tours.deleteTour);

// Admin Destinations
router.get('/admin/destinations', requireAdmin, destinations.listDestinations);
router.post(
  '/admin/destinations',
  requireAdmin,
  uploadMiddleware.fields([
    { name: 'mainImage', maxCount: 1 },
    { name: 'additionalImages', maxCount: 8 },
  ]),
  destinations.createDestination
);
router.put(
  '/admin/destinations/:id',
  requireAdmin,
  uploadMiddleware.fields([
    { name: 'mainImage', maxCount: 1 },
    { name: 'additionalImages', maxCount: 8 },
  ]),
  destinations.updateDestination
);
router.delete('/admin/destinations/:id', requireAdmin, destinations.deleteDestination);

// Admin Gallery
router.post(
  '/admin/gallery',
  requireAdmin,
  uploadMiddleware.array('images', 12),
  gallery.uploadGalleryImages
);
router.put(
  '/admin/gallery/:id',
  requireAdmin,
  uploadMiddleware.single('image'),
  gallery.updateGalleryImage
);
router.delete('/admin/gallery/:id', requireAdmin, gallery.deleteGalleryImage);

// Admin Reviews
router.get('/admin/reviews', requireAdmin, reviews.listAdminReviews);
router.put('/admin/reviews/:id', requireAdmin, reviews.updateAdminReview);
router.delete('/admin/reviews/:id', requireAdmin, reviews.deleteReview);

// Admin Inquiries
router.get('/admin/inquiries', requireAdmin, inquiries.listAdminInquiries);
router.patch('/admin/inquiries/:id', requireAdmin, inquiries.updateInquiryStatus);
router.delete('/admin/inquiries/:id', requireAdmin, inquiries.deleteInquiry);

// Admin Settings
router.put(
  '/admin/settings',
  requireAdmin,
  uploadMiddleware.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'heroImage', maxCount: 1 },
    { name: 'aboutImage', maxCount: 1 },
  ]),
  settings.updateSettings
);

export default router;
