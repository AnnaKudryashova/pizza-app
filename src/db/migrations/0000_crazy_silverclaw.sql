CREATE TABLE "shipments" (
	"id" uuid PRIMARY KEY NOT NULL,
	"customer_name" varchar(100) NOT NULL,
	"warehouse" varchar(50) NOT NULL,
	"ingredient" varchar(100) NOT NULL,
	"quantity" integer NOT NULL,
	"unit" varchar(20),
	"created_at" timestamp DEFAULT now() NOT NULL,
	"modified_at" timestamp DEFAULT now() NOT NULL
);
