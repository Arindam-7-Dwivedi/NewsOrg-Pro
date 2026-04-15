"use server";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// --- Dashboard Stats ---
export async function getDashboardStats() {
  try {
    const counts = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(schema.newspaper),
      db.select({ count: sql<number>`count(*)` }).from(schema.employee),
      db.select({ count: sql<number>`count(*)` }).from(schema.edition),
      db.select({ count: sql<number>`count(*)` }).from(schema.article),
      db.select({ count: sql<number>`count(*)` }).from(schema.subscriber),
      db.select({ count: sql<number>`count(*)` }).from(schema.advertiser),
    ]);

    return {
      stats: {
        newspapers: Number(counts[0][0].count),
        employees: Number(counts[1][0].count),
        editions: Number(counts[2][0].count),
        articles: Number(counts[3][0].count),
        subscribers: Number(counts[4][0].count),
        advertisers: Number(counts[5][0].count),
      },
      error: null,
    };
  } catch (err: any) {
    return { stats: null, error: err.message };
  }
}

// --- Newspaper Actions ---
export async function getNewspapers() {
  try {
    const data = await db.select().from(schema.newspaper).orderBy(schema.newspaper.newspaperId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertNewspaper(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const name = formData.get("name") as string;
  const language = formData.get("language") as string;
  const publisher = formData.get("publisher") as string;

  try {
    if (id) {
      await db.update(schema.newspaper).set({ name, language, publisher }).where(eq(schema.newspaper.newspaperId, id));
    } else {
      await db.insert(schema.newspaper).values({ name, language, publisher });
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteNewspaper(id: number) {
  try {
    await db.delete(schema.newspaper).where(eq(schema.newspaper.newspaperId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Employee Actions ---
export async function getEmployees() {
  try {
    const data = await db.select({
      empId: schema.employee.empId,
      name: schema.employee.name,
      role: schema.employee.role,
      salary: schema.employee.salary,
      newspaperId: schema.employee.newspaperId,
      newspaperName: schema.newspaper.name,
    })
      .from(schema.employee)
      .leftJoin(schema.newspaper, eq(schema.employee.newspaperId, schema.newspaper.newspaperId))
      .orderBy(schema.employee.empId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertEmployee(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const name = formData.get("name") as string;
  const role = formData.get("role") as string;
  const salary = formData.get("salary") as string;
  const newspaperId = Number(formData.get("newspaperId"));

  try {
    if (id) {
      await db.update(schema.employee).set({ name, role, salary, newspaperId }).where(eq(schema.employee.empId, id));
    } else {
      await db.insert(schema.employee).values({ name, role, salary, newspaperId });
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteEmployee(id: number) {
  try {
    await db.delete(schema.employee).where(eq(schema.employee.empId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Edition Actions ---
export async function getEditions() {
  try {
    const data = await db.select({
      editionId: schema.edition.editionId,
      editionDate: schema.edition.editionDate,
      city: schema.edition.city,
      newspaperId: schema.edition.newspaperId,
      newspaperName: schema.newspaper.name,
    })
      .from(schema.edition)
      .leftJoin(schema.newspaper, eq(schema.edition.newspaperId, schema.newspaper.newspaperId))
      .orderBy(schema.edition.editionId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertEdition(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const editionDate = formData.get("editionDate") as string;
  const city = formData.get("city") as string;
  const newspaperId = Number(formData.get("newspaperId"));

  try {
    if (id) {
      await db.update(schema.edition).set({ editionDate, city, newspaperId }).where(eq(schema.edition.editionId, id));
    } else {
      await db.insert(schema.edition).values({ editionDate, city, newspaperId });
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteEdition(id: number) {
  try {
    await db.delete(schema.edition).where(eq(schema.edition.editionId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Article Actions ---
export async function getArticles() {
  try {
    const data = await db.select({
      articleId: schema.article.articleId,
      title: schema.article.title,
      context: schema.article.context,
      publishDate: schema.article.publishDate,
      empId: schema.article.empId,
      editionId: schema.article.editionId,
      categoryId: schema.article.categoryId,
      authorName: schema.employee.name,
      editionCity: schema.edition.city,
      categoryName: schema.category.categoryName,
    })
      .from(schema.article)
      .leftJoin(schema.employee, eq(schema.article.empId, schema.employee.empId))
      .leftJoin(schema.edition, eq(schema.article.editionId, schema.edition.editionId))
      .leftJoin(schema.category, eq(schema.article.categoryId, schema.category.categoryId))
      .orderBy(schema.article.articleId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertArticle(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const title = formData.get("title") as string;
  const context = formData.get("context") as string;
  const publishDate = formData.get("publishDate") as string;
  const empId = Number(formData.get("empId"));
  const editionId = Number(formData.get("editionId"));
  const categoryId = Number(formData.get("categoryId"));

  try {
    const values = { title, context, publishDate, empId, editionId, categoryId };
    if (id) {
      await db.update(schema.article).set(values).where(eq(schema.article.articleId, id));
    } else {
      await db.insert(schema.article).values(values);
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteArticle(id: number) {
  try {
    await db.delete(schema.article).where(eq(schema.article.articleId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Category Actions ---
export async function getCategories() {
  try {
    const data = await db.select().from(schema.category).orderBy(schema.category.categoryId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertCategory(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const categoryName = formData.get("categoryName") as string;

  try {
    if (id) {
      await db.update(schema.category).set({ categoryName }).where(eq(schema.category.categoryId, id));
    } else {
      await db.insert(schema.category).values({ categoryName });
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteCategory(id: number) {
  try {
    await db.delete(schema.category).where(eq(schema.category.categoryId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Advertiser Actions ---
export async function getAdvertisers() {
  try {
    const data = await db.select().from(schema.advertiser).orderBy(schema.advertiser.advertiserId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertAdvertiser(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const name = formData.get("name") as string;
  const contactNo = formData.get("contactNo") as string;

  try {
    if (id) {
      await db.update(schema.advertiser).set({ name, contactNo }).where(eq(schema.advertiser.advertiserId, id));
    } else {
      await db.insert(schema.advertiser).values({ name, contactNo });
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteAdvertiser(id: number) {
  try {
    await db.delete(schema.advertiser).where(eq(schema.advertiser.advertiserId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Advertisement Actions ---
export async function getAdvertisements() {
  try {
    const data = await db.select({
      adId: schema.advertisement.adId,
      adType: schema.advertisement.adType,
      cost: schema.advertisement.cost,
      editionId: schema.advertisement.editionId,
      advertiserId: schema.advertisement.advertiserId,
      editionCity: schema.edition.city,
      advertiserName: schema.advertiser.name,
    })
      .from(schema.advertisement)
      .leftJoin(schema.edition, eq(schema.advertisement.editionId, schema.edition.editionId))
      .leftJoin(schema.advertiser, eq(schema.advertisement.advertiserId, schema.advertiser.advertiserId))
      .orderBy(schema.advertisement.adId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertAdvertisement(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const adType = formData.get("adType") as string;
  const cost = formData.get("cost") as string;
  const editionId = Number(formData.get("editionId"));
  const advertiserId = Number(formData.get("advertiserId"));

  try {
    const values = { adType, cost, editionId, advertiserId };
    if (id) {
      await db.update(schema.advertisement).set(values).where(eq(schema.advertisement.adId, id));
    } else {
      await db.insert(schema.advertisement).values(values);
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteAdvertisement(id: number) {
  try {
    await db.delete(schema.advertisement).where(eq(schema.advertisement.adId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Distribution Actions ---
export async function getDistributions() {
  try {
    const data = await db.select().from(schema.distribution).orderBy(schema.distribution.distId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertDistribution(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const area = formData.get("area") as string;
  const copies = Number(formData.get("copies"));

  try {
    if (id) {
      await db.update(schema.distribution).set({ area, copies }).where(eq(schema.distribution.distId, id));
    } else {
      await db.insert(schema.distribution).values({ area, copies });
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteDistribution(id: number) {
  try {
    await db.delete(schema.distribution).where(eq(schema.distribution.distId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Subscriber Actions ---
export async function getSubscribers() {
  try {
    const data = await db.select({
      subscriberId: schema.subscriber.subscriberId,
      name: schema.subscriber.name,
      address: schema.subscriber.address,
      editionId: schema.subscriber.editionId,
      distId: schema.subscriber.distId,
      editionCity: schema.edition.city,
      distributionArea: schema.distribution.area,
    })
      .from(schema.subscriber)
      .leftJoin(schema.edition, eq(schema.subscriber.editionId, schema.edition.editionId))
      .leftJoin(schema.distribution, eq(schema.subscriber.distId, schema.distribution.distId))
      .orderBy(schema.subscriber.subscriberId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertSubscriber(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const name = formData.get("name") as string;
  const address = formData.get("address") as string;
  const editionId = Number(formData.get("editionId"));
  const distId = Number(formData.get("distId"));

  try {
    const values = { name, address, editionId, distId };
    if (id) {
      await db.update(schema.subscriber).set(values).where(eq(schema.subscriber.subscriberId, id));
    } else {
      await db.insert(schema.subscriber).values(values);
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteSubscriber(id: number) {
  try {
    await db.delete(schema.subscriber).where(eq(schema.subscriber.subscriberId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// --- Subscription Actions ---
export async function getSubscriptions() {
  try {
    const data = await db.select({
      subscriptionId: schema.subscription.subscriptionId,
      planType: schema.subscription.planType,
      duration: schema.subscription.duration,
      subscriberId: schema.subscription.subscriberId,
      subscriberName: schema.subscriber.name,
    })
      .from(schema.subscription)
      .leftJoin(schema.subscriber, eq(schema.subscription.subscriberId, schema.subscriber.subscriberId))
      .orderBy(schema.subscription.subscriptionId);
    return { data, error: null };
  } catch (err: any) {
    return { data: [], error: err.message };
  }
}

export async function upsertSubscription(formData: FormData) {
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const planType = formData.get("planType") as string;
  const duration = formData.get("duration") as string;
  const subscriberId = Number(formData.get("subscriberId"));

  try {
    const values = { planType, duration, subscriberId };
    if (id) {
      await db.update(schema.subscription).set(values).where(eq(schema.subscription.subscriptionId, id));
    } else {
      await db.insert(schema.subscription).values(values);
    }
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteSubscription(id: number) {
  try {
    await db.delete(schema.subscription).where(eq(schema.subscription.subscriptionId, id));
    revalidatePath("/");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
