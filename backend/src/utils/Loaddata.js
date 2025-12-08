//The Below code is used to upload the CSV file into MongoDB


// const path = require("path");
// const csv = require("csvtojson");
// const Sale = require("../models/Sale");

// async function importSalesDataIfNeeded() {
//   const count = await Sale.estimatedDocumentCount();
//   if (count > 0) {
//     console.log(
//       `Sales collection already has ${count} documents. Skipping CSV import.`
//     );
//     return;
//   }

//   const filePath = path.join(
//     __dirname,
//     "../../data/truestate_assignment_dataset.csv"
//   );
//   console.log("Importing dataset from CSV (streaming):", filePath);

//   const BATCH_SIZE = 10000;
//   let batch = [];
//   let totalInserted = 0;

//   await new Promise((resolve, reject) => {
//     csv()
//       .fromFile(filePath)
//       .subscribe(
//         async (row) => {
//           const doc = {
//             transactionId:
//               row["Transaction ID"] ||
//               row["Transaction Id"] ||
//               row["Transaction_Id"] ||
//               row["Order ID"] ||
//               row["Order Id"] ||
//               null,

//             customerId: row["Customer ID"],
//             customerName: row["Customer Name"],
//             phoneNumber: row["Phone Number"],
//             gender: row["Gender"],
//             age: row["Age"] ? Number(row["Age"]) : null,
//             customerRegion: row["Customer Region"],
//             customerType: row["Customer Type"],

//             productId: row["Product ID"],
//             productName: row["Product Name"],
//             brand: row["Brand"],
//             productCategory: row["Product Category"],
//             tags: row["Tags"],

//             quantity: row["Quantity"] ? Number(row["Quantity"]) : 0,
//             pricePerUnit: row["Price per Unit"]
//               ? Number(row["Price per Unit"])
//               : 0,
//             discountPercentage: row["Discount Percentage"]
//               ? Number(row["Discount Percentage"])
//               : 0,
//             totalAmount: row["Total Amount"]
//               ? Number(row["Total Amount"])
//               : 0,
//             finalAmount: row["Final Amount"]
//               ? Number(row["Final Amount"])
//               : 0,

//             date: row["Date"] ? new Date(row["Date"]) : null,
//             paymentMethod: row["Payment Method"],
//             orderStatus: row["Order Status"],
//             deliveryType: row["Delivery Type"],
//             storeId: row["Store ID"],
//             storeLocation: row["Store Location"],
//             salespersonId: row["Salesperson ID"],
//             employeeName: row["Employee Name"],
//           };

//           batch.push(doc);

//           if (batch.length >= BATCH_SIZE) {
//             await Sale.insertMany(batch);
//             totalInserted += batch.length;
//             console.log(`Inserted ${totalInserted} docs so far...`);
//             batch = [];
//           }
//         },
//         (err) => {
//           console.error("Error while streaming CSV:", err);
//           reject(err);
//         },
//         async () => {
//           if (batch.length > 0) {
//             await Sale.insertMany(batch);
//             totalInserted += batch.length;
//           }
//           console.log(`CSV import completed. Total inserted: ${totalInserted}`);
//           resolve();
//         }
//       );
//   });
// }

// module.exports = {
//   importSalesDataIfNeeded,
// };
