const mongoose = require("mongoose");

const SaleSchema = new mongoose.Schema(
  {
    transactionId: { type: String, index: true },

    customerId: String,
    customerName: { type: String, index: true },
    phoneNumber: { type: String, index: true },
    gender: String,
    age: Number,
    customerRegion: { type: String, index: true },
    customerType: String,

    productId: String,
    productName: String,
    brand: String,
    productCategory: { type: String, index: true },
    tags: String,

    quantity: Number,
    pricePerUnit: Number,
    discountPercentage: Number,
    totalAmount: Number,
    finalAmount: Number,

    date: { type: Date, index: true },
    paymentMethod: String,
    orderStatus: String,
    deliveryType: String,
    storeId: String,
    storeLocation: String,
    salespersonId: String,
    employeeName: String
  },
  {
    timestamps: false,
    versionKey: false
  }
);

module.exports = mongoose.model("Sale", SaleSchema);
