// app/data/catalogAdapter.js
import "server-only";
// IMPORTANT: this JSON is the output from your CSV (array of rows)
import RAW_ROWS from "@/app/data/products.local.json";

// Normalize a CSV row into a UI-friendly product object
function normalizeRow(row = {}) {
  const n = (k) => Number(String(row[k] ?? "").replace(/[^\d.]/g, "")) || 0;
  const b = (k) => {
    const v = String(row[k] ?? "")
      .trim()
      .toLowerCase();
    return v === "yes" || v === "true" || v === "1";
  };

  const slug = String(row["Product Handle"] || row.slug || "")
    .trim()
    .toLowerCase();

  const name = String(row["Product Name"] || row.name || "").trim();
  const brand = String(row["Brand"] || row.brand || "").trim();

  const mrp = n("MRP");
  const price = n("Price");
  const stock = n("Stock On Hand");

  const images = [
    row["Image URL 1"],
    row["Image URL 2"],
    row["Image URL 3"],
  ].filter(Boolean);

  return {
    // core identity
    slug,
    title: name,
    name, // keep both for convenience
    brand,
    categories: [row["Category"] || row["AttributeType2"] || "Products"].filter(
      Boolean
    ),

    // pricing/stock
    mrp,
    priceMin: price,
    priceFormatted: price ? `₹${price.toLocaleString("en-IN")}` : "—",
    inStock: stock > 0,

    // misc
    sku: row["SKU"] || "",
    barcode: row["Barcode"] || "",
    onSale: b("On Sale"),
    returnable: b("Qualifies For Returns"),
    highlights: [
      row["AttributeName1"] && row["AttributeType1"]
        ? `${row["AttributeName1"]}: ${row["AttributeType1"]}`
        : null,
      row["AttributeName2"] && row["AttributeType2"]
        ? `${row["AttributeName2"]}: ${row["AttributeType2"]}`
        : null,
    ].filter(Boolean),

    descriptionShort: row["Store Description"] || "",
    descriptionLong: row["Long Description"] || "",

    // media
    images,
    mainImage: images[0] || "",
  };
}

const PRODUCTS = (RAW_ROWS || []).map(normalizeRow);

export async function getAllProducts() {
  return PRODUCTS;
}

export async function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug) || null;
}
