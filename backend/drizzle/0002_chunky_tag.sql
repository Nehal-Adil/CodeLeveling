CREATE TABLE "test_case_results" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"submission_id" uuid NOT NULL,
	"test_case" integer NOT NULL,
	"passed" boolean NOT NULL,
	"stdout" text,
	"expected" text NOT NULL,
	"stderr" text,
	"compile_output" text,
	"status" text NOT NULL,
	"memory" text,
	"time" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "test_case_results" ADD CONSTRAINT "test_case_results_submission_id_submissions_id_fk" FOREIGN KEY ("submission_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "submission_idx" ON "test_case_results" USING btree ("submission_id");