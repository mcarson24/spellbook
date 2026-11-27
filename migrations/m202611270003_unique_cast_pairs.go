package migrations

import (
	"github.com/go-gormigrate/gormigrate/v2"
	"gorm.io/gorm"
)

func uniqueCastPairs() *gormigrate.Migration {
	return &gormigrate.Migration{
		ID: "202611270003",
		Migrate: func(tx *gorm.DB) error {
			return tx.Exec(`
				CREATE UNIQUE INDEX idx_casts_wizard_spell
				ON casts(wizard_id, spell_id);
			`).Error
		},
	}
}
