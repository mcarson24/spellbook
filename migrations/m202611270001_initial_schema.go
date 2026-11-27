package migrations

import (
	"github.com/go-gormigrate/gormigrate/v2"
	"gorm.io/gorm"
)

func createInitialSchema() *gormigrate.Migration {
	return &gormigrate.Migration{
		ID: "202611270001",
		Migrate: func(tx *gorm.DB) error {
			return tx.Exec(
				`CREATE TABLE IF NOT EXISTS "houses" (
	"id" INTEGER NOT NULL,
	"name" VARCHAR NOT NULL,
	PRIMARY KEY("id")
);

CREATE TABLE IF NOT EXISTS "spells" (
	"id" INTEGER NOT NULL,
	"name" VARCHAR NOT NULL,
	"incantation" VARCHAR,
	PRIMARY KEY("id")
);

CREATE TABLE IF NOT EXISTS "casts" (
	"id" INTEGER NOT NULL,
	"wizard_id" INTEGER NOT NULL,
	"spell_id" INTEGER NOT NULL,
	PRIMARY KEY("id"),
	UNIQUE("wizard_id", "spell_id"),
	FOREIGN KEY ("wizard_id") REFERENCES "wizards"("id")
	ON UPDATE NO ACTION ON DELETE NO ACTION,
	FOREIGN KEY ("spell_id") REFERENCES "spells"("id")
	ON UPDATE NO ACTION ON DELETE NO ACTION
);

CREATE TABLE IF NOT EXISTS "books" (
	"id" INTEGER NOT NULL,
	"title" VARCHAR NOT NULL,
	PRIMARY KEY("id")
);

CREATE TABLE IF NOT EXISTS "books_casts" (
	"id" INTEGER NOT NULL,
	"book_id" INTEGER NOT NULL,
	"cast_id" INTEGER NOT NULL,
	"page_number" INTEGER,
	PRIMARY KEY("id"),
	FOREIGN KEY ("cast_id") REFERENCES "casts"("id")
	ON UPDATE NO ACTION ON DELETE NO ACTION,
	FOREIGN KEY ("book_id") REFERENCES "books"("id")
	ON UPDATE NO ACTION ON DELETE NO ACTION
);

CREATE TABLE IF NOT EXISTS "wizards" (
	"id" INTEGER NOT NULL,
	"name" VARCHAR NOT NULL,
	"house_id" INTEGER NOT NULL,
	PRIMARY KEY("id"),
	FOREIGN KEY ("house_id") REFERENCES "houses"("id")
	ON UPDATE NO ACTION ON DELETE NO ACTION
);

CREATE INDEX idx_casts_spell_id ON casts(spell_id);
CREATE INDEX idx_casts_wizard_id ON casts(wizard_id);

CREATE INDEX idx_books_casts_cast_id ON books_casts(cast_id);
CREATE INDEX idx_books_casts_book_id ON books_casts(book_id);
`,
			).Error
		},
	}
}