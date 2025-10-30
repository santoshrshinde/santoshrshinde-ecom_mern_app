const express = require('express');
const CartController = require('../controllers/cartController');
const auth = require('../middleware/auth');

const router = express.Router();
const cartController = new CartController();

/**
 * @swagger
 * /api/carts:
 *   get:
 *     summary: Get current user's cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart details
 *       404:
 *         description: Cart not found
 */
router.get('/', auth, (req, res) => cartController.getCart(req, res));

/**
 * @swagger
 * /api/carts:
 *   post:
 *     summary: Add item to cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: string
 *               quantity:
 *                 type: number
 *     responses:
 *       200:
 *         description: Item added to cart
 */
router.post('/', auth, (req, res) => cartController.addToCart(req, res));

/**
 * @swagger
 * /api/carts/remove:
 *   post:
 *     summary: Remove item from cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Item removed from cart
 */
router.post('/remove', auth, (req, res) => cartController.removeFromCart(req, res));

/**
 * @swagger
 * /api/carts/clear:
 *   post:
 *     summary: Clear cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart cleared
 */
router.post('/clear', auth, (req, res) => cartController.clearCart(req, res));

module.exports = router;