import mongoose from 'mongoose';

const scanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  expiryDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Scan', scanSchema);









// const mongoose = require('mongoose');

// const productSchema = new mongoose.Schema({
//     name: {
//         type: String,
//         required: [true, 'Please enter product name'],
//         trim: true,
//         maxLength: [100, 'Product name cannot exceed 100 characters']
//     },
//     description: {
//         type: String,
//         required: [true, 'Please enter product description']
//     },
//     price: {
//         type: Number,
//         required: [true, 'Please enter product price'],
//         maxLength: [8, 'Price cannot exceed 8 characters'],
//         default: 0.0
//     },
//     images: [
//         {
//             url: {
//                 type: String,
//                 required: true
//             }
//         }
//     ],
//     category: {
//         type: String,
//         required: [true, 'Please select category for this product'],
//         enum: {
//             values: [
//                 'Electronics',
//                 'Cameras',
//                 'Laptops',
//                 'Accessories',
//                 'Headphones',
//                 'Food',
//                 'Books',
//                 'Clothes/Shoes',
//                 'Beauty/Health',
//                 'Sports',
//                 'Outdoor',
//                 'Home'
//             ],
//             message: 'Please select correct category for product'
//         }
//     },
//     seller: {
//         type: mongoose.Schema.ObjectId,
//         ref: 'User',
//         required: true
//     },
//     stock: {
//         type: Number,
//         required: [true, 'Please enter product stock'],
//         maxLength: [5, 'Stock cannot exceed 5 characters'],
//         default: 0
//     },
//     ratings: {
//         type: Number,
//         default: 0
//     },
//     numOfReviews: {
//         type: Number,
//         default: 0
//     },
//     reviews: [
//         {
//             user: {
//                 type: mongoose.Schema.ObjectId,
//                 ref: 'User',
//                 required: true
//             },
//             name: {
//                 type: String,
//                 required: true
//             },
//             rating: {
//                 type: Number,
//                 required: true
//             },
//             comment: {
//                 type: String,
//                 required: true
//             }
//         }
//     ],
//     createdAt: {
//         type: Date,
//         default: Date.now
//     }
// });

// module.exports = mongoose.model('Product', productSchema); 