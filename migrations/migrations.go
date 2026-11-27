package migrations

import (
	"github.com/go-gormigrate/gormigrate/v2"
	"gorm.io/gorm"
)

func Run(db *gorm.DB) error {
	opts := *gormigrate.DefaultOptions
	opts.UseTransaction = true

	return gormigrate.New(
		db,
		&opts,
		[]*gormigrate.Migration{
			createInitialSchema(),
			addSpellCategories(),
			uniqueCastPairs(),
		},
	).Migrate()
}
