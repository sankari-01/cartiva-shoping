const express = require('express');
const { createCoupon, deleteCoupon, getAllCoupons, getAdminCoupons } = require('../controllers/couponController');
const { isAuthenticatedUser, authorizeRoles } = require('../middlewares/auth');

const router = express.Router();

router.route('/coupons').get(getAllCoupons);

router.route('/admin/coupons')
    .get(isAuthenticatedUser, authorizeRoles("admin"), getAdminCoupons)
    .post(isAuthenticatedUser, authorizeRoles("admin"), createCoupon);

router.route('/admin/coupon/:id')
    .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteCoupon);

module.exports = router;
