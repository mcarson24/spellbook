package migrations

import (
	"github.com/go-gormigrate/gormigrate/v2"
	"gorm.io/gorm"
)

func addSpellCategories() *gormigrate.Migration {
	return &gormigrate.Migration{
		ID: "202611270002",
		Migrate: func(tx *gorm.DB) error {
			return tx.Exec(
				`CREATE TABLE IF NOT EXISTS "spell_categories" (
	"id" INTEGER NOT NULL,
	"name" VARCHAR NOT NULL UNIQUE,
	PRIMARY KEY("id")
);

ALTER TABLE spells ADD COLUMN category_id INTEGER
	REFERENCES spell_categories(id);

CREATE INDEX idx_spells_category_id ON spells(category_id);`,
			).Error
		},
	}
}
