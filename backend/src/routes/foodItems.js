import express from 'express';
import { check, validationResult } from 'express-validator';
import authMiddleware from '../middleware/auth.js';
import FoodItem from '../models/FoodItem.js';
const router = express.Router();

// Get all food items
router.get('/', async (req, res) => {
  try {
    const foodItems = await FoodItem.find().populate('createdBy', 'name organization');
    res.json(foodItems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create food item (donor only)
router.post(
  '/',
  [
    authMiddleware,
    check('name', 'Name is required').not().isEmpty(),
    check('description', 'Description is required').not().isEmpty(),
    check('price', 'Price is required').isNumeric(),
    check('category', 'Category is required').not().isEmpty(),
    check('available', 'Availability is required').isNumeric(),
  ],
  async (req, res) => {
    if (req.user.userType !== 'donor') {
      return res.status(403).json({ message: 'Donor access required' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const foodItem = new FoodItem({
        ...req.body,
        createdBy: req.user.id,
      });
      await foodItem.save();
      res.status(201).json(foodItem);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// Update food item (donor only)
router.put('/:id', authMiddleware, async (req, res) => {
  if (req.user.userType !== 'donor') {
    return res.status(403).json({ message: 'Donor access required' });
  }

  try {
    const foodItem = await FoodItem.findById(req.params.id);
    if (!foodItem) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    if (foodItem.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(foodItem, req.body);
    await foodItem.save();
    res.json(foodItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete food item (donor only)
router.delete('/:id', authMiddleware, async (req, res) => {
  if (req.user.userType !== 'donor') {
    return res.status(403).json({ message: 'Donor access required' });
  }

  try {
    const foodItem = await FoodItem.findById(req.params.id);
    if (!foodItem) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    if (foodItem.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await foodItem.remove();
    res.json({ message: 'Food item deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;






















// const Product = require('../models/product.model');
// const ErrorHandler = require('../utils/errorHandler');

// // Create new product => /api/v1/product/new
// exports.createProduct = async (req, res, next) => {
//     try {
//         req.body.seller = req.user.id;
        
//         const product = await Product.create(req.body);

//         res.status(201).json({
//             success: true,
//             product
//         });
//     } catch (error) {
//         next(new ErrorHandler(error.message, 400));
//     }
// };

// // Get all products => /api/v1/products
// exports.getProducts = async (req, res, next) => {
//     try {
//         const products = await Product.find();

//         res.status(200).json({
//             success: true,
//             count: products.length,
//             products
//         });
//     } catch (error) {
//         next(new ErrorHandler(error.message, 500));
//     }
// };

// // Get single product details => /api/v1/product/:id
// exports.getSingleProduct = async (req, res, next) => {
//     try {
//         const product = await Product.findById(req.params.id);

//         if (!product) {
//             return next(new ErrorHandler('Product not found', 404));
//         }

//         res.status(200).json({
//             success: true,
//             product
//         });
//     } catch (error) {
//         next(new ErrorHandler(error.message, 500));
//     }
// };

// // Update Product => /api/v1/product/:id
// exports.updateProduct = async (req, res, next) => {
//     try {
//         let product = await Product.findById(req.params.id);

//         if (!product) {
//             return next(new ErrorHandler('Product not found', 404));
//         }

//         // Check if user is the seller of the product
//         if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
//             return next(new ErrorHandler('You are not authorized to update this product', 403));
//         }

//         product = await Product.findByIdAndUpdate(req.params.id, req.body, {
//             new: true,
//             runValidators: true
//         });

//         res.status(200).json({
//             success: true,
//             product
//         });
//     } catch (error) {
//         next(new ErrorHandler(error.message, 500));
//     }
// };

// // Delete Product => /api/v1/product/:id
// exports.deleteProduct = async (req, res, next) => {
//     try {
//         const product = await Product.findById(req.params.id);

//         if (!product) {
//             return next(new ErrorHandler('Product not found', 404));
//         }

//         // Check if user is the seller of the product
//         if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
//             return next(new ErrorHandler('You are not authorized to delete this product', 403));
//         }

//         await product.deleteOne();

//         res.status(200).json({
//             success: true,
//             message: 'Product deleted successfully'
//         });
//     } catch (error) {
//         next(new ErrorHandler(error.message, 500));
//     }
// };

// // Create/Update product review => /api/v1/review
// exports.createProductReview = async (req, res, next) => {
//     try {
//         const { rating, comment, productId } = req.body;

//         const review = {
//             user: req.user.id,
//             name: req.user.name,
//             rating: Number(rating),
//             comment
//         };

//         const product = await Product.findById(productId);

//         if (!product) {
//             return next(new ErrorHandler('Product not found', 404));
//         }

//         const isReviewed = product.reviews.find(
//             review => review.user.toString() === req.user.id
//         );

//         if (isReviewed) {
//             // Update existing review
//             product.reviews.forEach(review => {
//                 if (review.user.toString() === req.user.id) {
//                     review.comment = comment;
//                     review.rating = rating;
//                 }
//             });
//         } else {
//             // Add new review
//             product.reviews.push(review);
//             product.numOfReviews = product.reviews.length;
//         }

//         // Update overall rating
//         product.ratings = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

//         await product.save({ validateBeforeSave: false });

//         res.status(200).json({
//             success: true
//         });
//     } catch (error) {
//         next(new ErrorHandler(error.message, 500));
//     }
// }; 