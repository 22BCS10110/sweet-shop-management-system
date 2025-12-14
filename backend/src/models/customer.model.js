import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        default: undefined,
        validate: {
            validator: function(v) {
                // Only validate if email is provided (not empty)
                if (!v || v.trim() === '') return true;
                return /^\S+@\S+\.\S+$/.test(v);
            },
            message: 'Please enter a valid email'
        }
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        street: String,
        city: String,
        state: String,
        zipCode: String
    },
    totalOrders: {
        type: Number,
        default: 0
    },
    totalSpent: {
        type: Number,
        default: 0,
        min: 0
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Index for faster queries
// Unique index on phone to prevent duplicate registrations
customerSchema.index({ phone: 1 }, { unique: true });
// Sparse index on email (only indexes documents that have email field)
customerSchema.index({ email: 1 }, { sparse: true });

export const Customer = mongoose.model('Customer', customerSchema);

