const express = require('express');
const Cart = require('../models/cart');

class CartController {
    // Get user's cart
    async getCart(req, res) {
        try {
            const cart = await Cart.findOne({ userId: req.user.userId }).populate('items.productId');
            if (!cart) return res.status(404).json({ message: 'Cart not found' });
            res.json(cart);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Add item to cart
    async addToCart(req, res) {
        try {
            const { productId, quantity } = req.body;
            let cart = await Cart.findOne({ userId: req.user.userId });
            if (!cart) {
                cart = new Cart({ userId: req.user.userId, items: [] });
            }
            const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += quantity;
            } else {
                cart.items.push({ productId, quantity });
            }
            cart.updatedAt = new Date();
            await cart.save();
            res.json(cart);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Remove item from cart
    async removeFromCart(req, res) {
        try {
            const { productId } = req.body;
            const cart = await Cart.findOne({ userId: req.user.userId });
            if (!cart) return res.status(404).json({ message: 'Cart not found' });
            cart.items = cart.items.filter(item => item.productId.toString() !== productId);
            cart.updatedAt = new Date();
            await cart.save();
            res.json(cart);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Clear cart
    async clearCart(req, res) {
        try {
            const cart = await Cart.findOne({ userId: req.user.userId });
            if (!cart) return res.status(404).json({ message: 'Cart not found' });
            cart.items = [];
            cart.updatedAt = new Date();
            await cart.save();
            res.json({ message: 'Cart cleared' });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
}

module.exports = CartController;