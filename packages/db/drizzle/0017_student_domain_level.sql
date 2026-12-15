CREATE TABLE "student_domain_level" (
	"student_id" uuid NOT NULL,
	"domain" "domain" NOT NULL,
	"level" "level" NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "student_domain_level_student_id_domain_pk" PRIMARY KEY("student_id","domain")
);
--> statement-breakpoint
ALTER TABLE "student_domain_level" ADD CONSTRAINT "student_domain_level_student_id_student_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."student"("id") ON DELETE cascade ON UPDATE no action;