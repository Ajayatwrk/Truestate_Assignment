const Sale = require("../models/Sale");

function buildQuery(params) {
  const {
    search,
    region,
    gender,
    ageMin,
    ageMax,
    category,
    tags,
    payment,
    startDate,
    endDate,
  } = params;

  const query = {};

  // Text search on customerName / phoneNumber
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ customerName: regex }, { phoneNumber: regex }];
  }

  // Helper to safely split CSV -> array
  const splitCsv = (value) =>
    value
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);

  // Region: multi-select
  if (region) {
    const regions = splitCsv(region);
    if (regions.length) {
      query.customerRegion = { $in: regions };
    }
  }

  // Gender: multi-select
  if (gender) {
    const genders = splitCsv(gender);
    if (genders.length) {
      query.gender = { $in: genders };
    }
  }

  // Age range
  if (ageMin || ageMax) {
    query.age = {};
    if (ageMin) query.age.$gte = Number(ageMin);
    if (ageMax) query.age.$lte = Number(ageMax);
  }

  // Product Category: multi-select
  if (category) {
    const categories = splitCsv(category);
    if (categories.length) {
      query.productCategory = { $in: categories };
    }
  }

  // Tags: treat as contains any of the given tags (case-insensitive)
  if (tags) {
    const tagList = splitCsv(tags);
    if (tagList.length) {
      query.tags = {
        $in: tagList.map((t) => new RegExp(t, "i")),
      };
    }
  }

  // Payment method: multi-select
  if (payment) {
    const methods = splitCsv(payment);
    if (methods.length) {
      query.paymentMethod = { $in: methods };
    }
  }

  // Date range
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      query.date.$lte = end;
    }
  }

  return query;
}

function buildSort(sortBy, order) {
  if (!sortBy) return {};
  const dir = order === "desc" ? -1 : 1;
  const sort = {};

  if (sortBy === "date") sort.date = dir;
  if (sortBy === "quantity") sort.quantity = dir;
  if (sortBy === "customerName") sort.customerName = dir;

  return sort;
}

async function getSales(params) {
  const page = Number(params.page) || 1;
  const pageSize = Number(params.pageSize) || 10;

  const query = buildQuery(params);
  const sort = buildSort(params.sortBy, params.order);

  const [items, total] = await Promise.all([
    Sale.find(query)
      .sort(sort)
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean(),
    Sale.countDocuments(query),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
  };
}

module.exports = {
  getSales,
};
