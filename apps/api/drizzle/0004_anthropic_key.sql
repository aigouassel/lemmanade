CREATE TABLE "anthropic_key" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"ciphertext" "bytea" NOT NULL,
	"iv" "bytea" NOT NULL,
	"auth_tag" "bytea" NOT NULL,
	"key_version" smallint NOT NULL,
	"last_four" text NOT NULL,
	"verified_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "anthropic_key_iv_length_check" CHECK (octet_length("anthropic_key"."iv") = 12),
	CONSTRAINT "anthropic_key_auth_tag_length_check" CHECK (octet_length("anthropic_key"."auth_tag") = 16)
);
--> statement-breakpoint
ALTER TABLE "anthropic_key" ADD CONSTRAINT "anthropic_key_user_id_user_profile_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user_profile"("id") ON DELETE cascade ON UPDATE no action;