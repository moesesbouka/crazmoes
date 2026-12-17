import { marketplaceDb } from "@/lib/marketplace-client";
import { classifyListing } from "./taxonomy";
import type { CatalogFilters, CatalogPage, StorefrontListing } from "./types";

const SELECT_FIELDS = "id,facebook_id,title,description,price,condition,images,category,listing_url,location,imported_at,updated_at,status";

function clampPageSize(value?: number) {
  if (!Number.isFinite(value)) return 36;
  return Math.min(72, Math.max(12, Math.floor(value as number)));
}

function cleanSearchTerm(value: string) {
  return value.replace(/[,%()]/g, " ").replace(/\s+/g, " ").trim();
}

// Filter on compact numeric keys before pagination, using the exact same code as the cards.
async function departmentIndex() {
  const rows = [];
  let cursor = 0;
  for (;;) {
    const {data,error} = await marketplaceDb.from("public_listings").select("id,title,category").gt("id",cursor).order("id").limit(500);
    if (error) throw error;
    if (!data?.length) break;
    for (const row of data) {
      const {department, subcategory} = classifyListing(row);
      rows.push({id:row.id, dept:department?.slug, sub:subcategory?.slug});
    }
    cursor = Number(data[data.length-1].id);
    if (data.length < 500) break;
  }
  return rows;
}
let index: ReturnType<typeof departmentIndex> | undefined;
let expires = 0;
async function matchingIds(dept: string, sub?:string) {
  if (!index || Date.now() > expires) {
    expires = Date.now()+60000;
    index = departmentIndex().catch(e=>{ index = undefined; throw e; });
  }
  return (await index).filter(x=>x.dept===dept && (!sub || x.sub===sub)).map(x=>x.id);
}

export async function fetchCatalogPage(filters: CatalogFilters = {}): Promise<CatalogPage> {
  const pageSize = clampPageSize(filters.pageSize);
  const page = Math.max(1, Math.floor(filters.page ?? 1));
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = marketplaceDb
    .from("public_listings")
    .select(SELECT_FIELDS, { count: "exact" });

  const q = cleanSearchTerm(filters.query ?? "");
  if (q) {
    query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
  }

  if (filters.department) {
    const ids = await matchingIds(filters.department,filters.subcategory);
    if (!ids.length) return {items:[],total:0,page:1,pageSize,totalPages:1};
    query = query.in("id",ids);
  }

  if (filters.condition) {
    query = query.eq("condition", filters.condition);
  }

  if (Number.isFinite(filters.minPrice)) {
    query = query.gte("price", Number(filters.minPrice));
  }

  if (Number.isFinite(filters.maxPrice)) {
    query = query.lte("price", Number(filters.maxPrice));
  }

  switch (filters.sort) {
    case "price-asc":
      query = query.order("price", { ascending: true, nullsFirst: false });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false, nullsFirst: false });
      break;
    case "title-asc":
      query = query.order("title", { ascending: true });
      break;
    case "newest":
    default:
      query = query.order("imported_at", { ascending: false, nullsFirst: false });
      break;
  }

  const { data, error, count } = await query.order("id",{ascending:false}).range(from, to);

  if (error) throw error;

  const items = ((data ?? []) as StorefrontListing[]).map(cleanLocation);
  const total = count ?? items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return {
    items,
    total,
    page: Math.min(page, totalPages),
    pageSize,
    totalPages,
  };
}

export async function fetchStorefrontListingByFacebookId(facebookId: string): Promise<StorefrontListing | null> {
  const cleanId = String(facebookId || "").trim();
  if (!/^\d{6,25}$/.test(cleanId)) return null;

  const { data, error } = await marketplaceDb
    .from("public_listings")
    .select(SELECT_FIELDS)
    .eq("facebook_id", cleanId)
    .maybeSingle();

  if (error) throw error;
  return data ? cleanLocation(data as StorefrontListing) : null;
}

function cleanLocation(item: StorefrontListing) {
  return /^https?:/i.test(item.location || "") ? {...item,location:"Buffalo, NY"} : item;
}

export function cleanImages(images: unknown): string[] {
  if (!Array.isArray(images)) return [];
  return images.filter((value): value is string => typeof value === "string" && /^https:\/\//i.test(value));
}

export function formatCatalogPrice(price: number | null) {
  if (!price || price <= 0) return "Make Offer";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}
