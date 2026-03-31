const mongoose = require('mongoose');

const IncomeSchema = new mongoose.Schema(
  {
    // Links income to the logged-in user — enforces data isolation at DB level
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxLength: [50, 'Title cannot exceed 50 characters'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [1, 'Amount must be at least ₹1'],
    },
    type: {
      type: String,
      default: 'income',
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'salary',
        'freelancing',
        'investments',
        'stocks',
        'mutual_funds',
        'rental',
        'business',
        'agriculture',
        'pension',
        'gift',
        'other',
      ],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxLength: [100, 'Description cannot exceed 100 characters'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Income', IncomeSchema);
