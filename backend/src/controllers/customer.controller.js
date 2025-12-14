import { asynchandler } from "../utils/asynchandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { Customer } from "../models/customer.model.js";

const createCustomer = asynchandler(async (req, res) => {
    const { name, email, phone, address } = req.body;

    if (!name || !phone) {
        throw new ApiError(400, "Name and phone are required");
    }

    // Check if customer with same phone exists
    const existingCustomer = await Customer.findOne({ phone });
    if (existingCustomer) {
        throw new ApiError(400, "Customer with this phone number already exists");
    }

    const customer = await Customer.create({
        name,
        email: email || "",
        phone,
        address: address || {}
    });

    res.status(201).json(
        new ApiResponse(201, customer, "Customer created successfully")
    );
});

const getAllCustomers = asynchandler(async (req, res) => {
    const { isActive, search, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (isActive !== undefined) filter.isActive = isActive === 'true';
    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: 'i' } },
            { phone: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } }
        ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const customers = await Customer.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit));

    const total = await Customer.countDocuments(filter);

    res.status(200).json(
        new ApiResponse(200, {
            customers,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / parseInt(limit))
            }
        }, "Customers fetched successfully")
    );
});

const getCustomerById = asynchandler(async (req, res) => {
    const { id } = req.params;

    const customer = await Customer.findById(id);
    if (!customer) {
        throw new ApiError(404, "Customer not found");
    }

    res.status(200).json(
        new ApiResponse(200, customer, "Customer fetched successfully")
    );
});

const updateCustomer = asynchandler(async (req, res) => {
    const { id } = req.params;
    const { name, email, phone, address, isActive } = req.body;

    const customer = await Customer.findById(id);
    if (!customer) {
        throw new ApiError(404, "Customer not found");
    }

    if (phone && phone !== customer.phone) {
        const existingCustomer = await Customer.findOne({ phone });
        if (existingCustomer) {
            throw new ApiError(400, "Customer with this phone number already exists");
        }
        customer.phone = phone;
    }

    if (name) customer.name = name;
    if (email !== undefined) customer.email = email;
    if (address) customer.address = { ...customer.address, ...address };
    if (isActive !== undefined) customer.isActive = isActive;

    await customer.save();

    res.status(200).json(
        new ApiResponse(200, customer, "Customer updated successfully")
    );
});

const deleteCustomer = asynchandler(async (req, res) => {
    const { id } = req.params;

    const customer = await Customer.findById(id);
    if (!customer) {
        throw new ApiError(404, "Customer not found");
    }

    await Customer.findByIdAndDelete(id);

    res.status(200).json(
        new ApiResponse(200, null, "Customer deleted successfully")
    );
});

// Public registration endpoint (no auth required)
const registerCustomer = asynchandler(async (req, res) => {
    const { name, email, phone, address } = req.body;

    if (!name || !phone) {
        throw new ApiError(400, "Name and phone are required");
    }

    // Trim and validate phone
    const trimmedPhone = phone.trim();
    if (!trimmedPhone) {
        throw new ApiError(400, "Phone number cannot be empty");
    }

    // Check if customer with same phone exists (database-level check)
    const existingCustomer = await Customer.findOne({ phone: trimmedPhone });
    if (existingCustomer) {
        throw new ApiError(400, "Customer with this phone number already exists. Please login instead.");
    }

    // Build customer data object
    const customerData = {
        name: name.trim(),
        phone: trimmedPhone,
        address: address || {},
        isActive: true
    };

    // Only add email if provided and not empty
    if (email && email.trim()) {
        customerData.email = email.trim().toLowerCase();
    }

    // Create customer in database
    let customer;
    try {
        customer = await Customer.create(customerData);
    } catch (error) {
        // Handle duplicate key error (in case of race condition)
        if (error.code === 11000) {
            throw new ApiError(400, "Customer with this phone number already exists. Please login instead.");
        }
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message).join(', ');
            throw new ApiError(400, `Validation error: ${messages}`);
        }
        throw error;
    }

    // Return customer data (without sensitive info if any)
    const responseData = {
        _id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        totalOrders: customer.totalOrders,
        totalSpent: customer.totalSpent,
        isActive: customer.isActive,
        createdAt: customer.createdAt
    };

    res.status(201).json(
        new ApiResponse(201, responseData, "Customer registered successfully")
    );
});

// Public login endpoint (no auth required) - phone-based login
const loginCustomer = asynchandler(async (req, res) => {
    const { phone, name } = req.body;

    if (!phone) {
        throw new ApiError(400, "Phone number is required");
    }

    // Find customer by phone
    const customer = await Customer.findOne({ phone });
    if (!customer) {
        throw new ApiError(404, "Customer not found. Please register first.");
    }

    // Optional: verify name matches (if provided)
    if (name && customer.name.toLowerCase() !== name.toLowerCase()) {
        throw new ApiError(401, "Name does not match. Please check your details.");
    }

    if (!customer.isActive) {
        throw new ApiError(403, "Your account is inactive. Please contact support.");
    }

    // Return customer data
    const customerData = {
        _id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        totalOrders: customer.totalOrders,
        totalSpent: customer.totalSpent,
        isActive: customer.isActive,
        createdAt: customer.createdAt
    };

    res.status(200).json(
        new ApiResponse(200, customerData, "Customer logged in successfully")
    );
});

export { 
    createCustomer, 
    getAllCustomers, 
    getCustomerById, 
    updateCustomer, 
    deleteCustomer,
    registerCustomer,
    loginCustomer
};

