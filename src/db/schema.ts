import { pgTable, foreignKey, serial, date, text, integer, unique, numeric } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const edition = pgTable("edition", {
	editionId: serial("edition_id").primaryKey().notNull(),
	editionDate: date("edition_date").notNull(),
	city: text().notNull(),
	newspaperId: integer("newspaper_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.newspaperId],
			foreignColumns: [newspaper.newspaperId],
			name: "edition_newspaper_id_newspaper_newspaper_id_fk"
		}),
]);

export const advertiser = pgTable("advertiser", {
	advertiserId: serial("advertiser_id").primaryKey().notNull(),
	name: text().notNull(),
	contactNo: text("contact_no").notNull(),
});

export const subscription = pgTable("subscription", {
	subscriptionId: serial("subscription_id").primaryKey().notNull(),
	planType: text("plan_type").notNull(),
	duration: text().notNull(),
	subscriberId: integer("subscriber_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.subscriberId],
			foreignColumns: [subscriber.subscriberId],
			name: "subscription_subscriber_id_subscriber_subscriber_id_fk"
		}),
	unique("subscription_subscriber_id_unique").on(table.subscriberId),
]);

export const subscriber = pgTable("subscriber", {
	subscriberId: serial("subscriber_id").primaryKey().notNull(),
	name: text().notNull(),
	address: text().notNull(),
	editionId: integer("edition_id").notNull(),
	distId: integer("dist_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.editionId],
			foreignColumns: [edition.editionId],
			name: "subscriber_edition_id_edition_edition_id_fk"
		}),
	foreignKey({
			columns: [table.distId],
			foreignColumns: [distribution.distId],
			name: "subscriber_dist_id_distribution_dist_id_fk"
		}),
]);

export const distribution = pgTable("distribution", {
	distId: serial("dist_id").primaryKey().notNull(),
	area: text().notNull(),
	copies: integer().notNull(),
});

export const category = pgTable("category", {
	categoryId: serial("category_id").primaryKey().notNull(),
	categoryName: text("category_name").notNull(),
});

export const newspaper = pgTable("newspaper", {
	newspaperId: serial("newspaper_id").primaryKey().notNull(),
	name: text().notNull(),
	language: text().notNull(),
	publisher: text().notNull(),
});

export const employee = pgTable("employee", {
	empId: serial("emp_id").primaryKey().notNull(),
	name: text().notNull(),
	role: text().notNull(),
	salary: numeric({ precision: 12, scale:  2 }).notNull(),
	newspaperId: integer("newspaper_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.newspaperId],
			foreignColumns: [newspaper.newspaperId],
			name: "employee_newspaper_id_newspaper_newspaper_id_fk"
		}),
]);

export const article = pgTable("article", {
	articleId: serial("article_id").primaryKey().notNull(),
	title: text().notNull(),
	context: text().notNull(),
	publishDate: date("publish_date").notNull(),
	empId: integer("emp_id").notNull(),
	editionId: integer("edition_id").notNull(),
	categoryId: integer("category_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.empId],
			foreignColumns: [employee.empId],
			name: "article_emp_id_employee_emp_id_fk"
		}),
	foreignKey({
			columns: [table.editionId],
			foreignColumns: [edition.editionId],
			name: "article_edition_id_edition_edition_id_fk"
		}),
	foreignKey({
			columns: [table.categoryId],
			foreignColumns: [category.categoryId],
			name: "article_category_id_category_category_id_fk"
		}),
]);

export const advertisement = pgTable("advertisement", {
	adId: serial("ad_id").primaryKey().notNull(),
	adType: text("ad_type").notNull(),
	cost: numeric({ precision: 12, scale:  2 }).notNull(),
	editionId: integer("edition_id").notNull(),
	advertiserId: integer("advertiser_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.editionId],
			foreignColumns: [edition.editionId],
			name: "advertisement_edition_id_edition_edition_id_fk"
		}),
	foreignKey({
			columns: [table.advertiserId],
			foreignColumns: [advertiser.advertiserId],
			name: "advertisement_advertiser_id_advertiser_advertiser_id_fk"
		}),
]);
