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

  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [
      { customerName: regex },
      { phoneNumber: regex },
    ];
  }

  if (region) {
    const regions = region.split(",").map((r) => r.trim());
    query.customerRegion = { $in: regions };
  }

  if (gender) {
    const genders = gender.split(",").map((g) => g.trim());
    query.gender = { $in: genders };
  }

  if (ageMin || ageMax) {
    query.age = {};
    if (ageMin) query.age.$gte = Number(ageMin);
    if (ageMax) query.age.$lte = Number(ageMax);
  }

  if (category) {
    const categories = category.split(",").map((c) => c.trim());
    query.productCategory = { $in: categories };
  }

  if (tags) {
    const tagList = tags.split(",").map((t) => t.trim());
    query.tags = { $in: tagList.map((t) => new RegExp(t, "i")) };
  }

  if (payment) {
    const methods = payment.split(",").map((m) => m.trim());
    query.paymentMethod = { $in: methods };
  }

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
