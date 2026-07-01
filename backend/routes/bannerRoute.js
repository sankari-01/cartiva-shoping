const express = require('express');
const { getBanners, createBanner, deleteBanner } = require('../controllers/bannerController');
const { isAuthenticatedUser, authorizeRoles } = require('../middlewares/auth');

const router = express.Router();

router.route('/banners').get(getBanners);

router.route('/admin/banner/new').post(isAuthenticatedUser, authorizeRoles('admin'), createBanner);

router.route('/admin/banner/:id').delete(isAuthenticatedUser, authorizeRoles('admin'), deleteBanner);

module.exports = router;
