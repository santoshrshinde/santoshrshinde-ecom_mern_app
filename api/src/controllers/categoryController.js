const Category = require('../models/category');

class CategoryController {
    // Create a new category
    async createCategory(req, res) {
        try {
            const category = new Category(req.body);
            await category.save();
            res.status(201).json(category);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }

    // Get all categories
    async getAllCategories(req, res) {
        try {
            const categories = await Category.find();
            res.json(categories);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Get category by ID
    async getCategoryById(req, res) {
        try {
            const category = await Category.findById(req.params.id);
            if (!category) return res.status(404).json({ message: 'Category not found' });
            res.json(category);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Update category
    async updateCategory(req, res) {
        try {
            const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!category) return res.status(404).json({ message: 'Category not found' });
            res.json(category);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }

    // Delete category
    async deleteCategory(req, res) {
        try {
            const category = await Category.findByIdAndDelete(req.params.id);
            if (!category) return res.status(404).json({ message: 'Category not found' });
            res.json({ message: 'Category deleted' });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
}

module.exports = CategoryController;