package seeders

import (
	"fmt"

	"gorm.io/gorm"
)

// Run inserts missing starter records without overwriting user edits.
// Keep demo cast occurrences out of reference data: their pages depend on edition.
func Run(db *gorm.DB) error {
	return db.Transaction(func(tx *gorm.DB) error {
		groups := []struct {
			table  string
			column string
			values []string
		}{
			{"houses", "name", []string{
				"Gryffindor", "Hufflepuff", "Ravenclaw", "Slytherin",
			}},
			{"books", "title", []string{
				"Harry Potter and the Philosopher's Stone",
				"Harry Potter and the Chamber of Secrets",
				"Harry Potter and the Prisoner of Azkaban",
				"Harry Potter and the Goblet of Fire",
				"Harry Potter and the Order of the Phoenix",
				"Harry Potter and the Half-Blood Prince",
				"Harry Potter and the Deathly Hallows",
			}},
			{"spell_categories", "name", []string{
				"Curse", "Charm", "Jinx", "Transfiguration", "Dark Charm", "Healing Spell", "Hex", "Counter-curse",
			}},
		}

		for _, group := range groups {
			for _, value := range group.values {
				// Match on names, not IDs, to preserve existing foreign keys.
				var count int64
				query := tx.Table(group.table).Where(
					group.column+" = ?", value,
				)
				if err := query.Count(&count).Error; err != nil {
					return fmt.Errorf("find seed %s %q: %w", group.table, value, err)
				}
				if count == 0 {
					if err := tx.Table(group.table).Create(
						map[string]interface{}{group.column: value},
					).Error; err != nil {
						return fmt.Errorf("seed %s %q: %w", group.table, value, err)
					}
				}
			}
		}

		for _, spell := range []struct {
			Name        string
			Incantation string
		}{
			{"Disarming Charm", "Expelliarmus"},
			{"Mending Charm", "Reparo"},
		} {
			var record struct {
				ID          uint
				Name        string
				Incantation string
			}
			if err := tx.Table("spells").
				Where("name = ?", spell.Name).
				Attrs(map[string]interface{}{
					"name": spell.Name, "incantation": spell.Incantation,
				}).
				FirstOrCreate(&record).Error; err != nil {
				return fmt.Errorf("seed spell %q: %w", spell.Name, err)
			}
		}

		for _, wizard := range []struct {
			Name	string
			House 	string
		}{
			{"Harry Potter", "Gryffindor"},
			{"Hermione Granger", "Gryffindor"},
			{"Luna Lovegood", "Ravenclaw"},
			{"Cedric Diggory", "Hufflepuff"},
			{"Draco Malfoy", "Slytherin"},
			{"Severus Snape", "Slytherin"},
			{"Sirius Black", "Gryffindor"},
		} {
			var house struct {
				ID uint
			}

			if err := tx.Table("houses").
				Where("name = ?", wizard.House).
				First(&house).Error; err != nil {
					return fmt.Errorf("find house %q: %w", wizard.House, err)
			}

			var record struct {
				ID		uint
				Name	string
				HouseID	uint	
			}

			if err := tx.Table("wizards").
				Where("name = ?", wizard.Name).
				Attrs(map[string]interface{}{
					"name":		wizard.Name,
					"house_id":	house.ID,
				}).
				FirstOrCreate(&record).Error; err != nil {
					return fmt.Errorf("seed wizard %q: %w", wizard.Name, err)
				}
		}

		for _, cast := range []struct {
			Wizard	string
			Spell	string
		}{
			{"Harry Potter", "Disarming Charm"},
			{"Hermione Granger", "Disarming Charm"},
			{"Harry Potter", "Mending Charm"},
		} {
			var spell struct {
				ID uint
			}

			if err := tx.Table("spells").
				Where("name = ?", cast.Spell).
				First(&spell).Error; err != nil {
					return fmt.Errorf("find spell %q: %w", cast.Spell, err)
				}

			var wizard struct {
				ID	uint
			}

			if err := tx.Table("wizards").
				Where("name = ?", cast.Wizard).
				First(&wizard).Error; err != nil {
					return fmt.Errorf("find wizard %q: %w", cast.Wizard, err)
				}
			
			var record struct {
				ID			uint
				WizardID	uint
				SpellID		uint
			}

			if err := tx.Table("casts").
				Where("wizard_id = ? AND spell_id = ?", wizard.ID, spell.ID).
				Attrs(map[string]interface{}{
					"wizard_id": wizard.ID,
					"spell_id": spell.ID,
				}).
				FirstOrCreate(&record).Error; err != nil {
					return fmt.Errorf("seed cast for %q using %q: %w", cast.Wizard, cast.Spell, err)
				}

		}

		for _, book_cast := range []struct {
			CastID	uint
			BookID	uint
		} {
			{1, 7},
			{2, 2},
			{3, 6},
		} {

		var record struct {
			ID		uint
			BookID	uint
			CastID	uint
		}

		if err := tx.Table("books_casts").
			Where("cast_id = ? AND book_id = ?", book_cast.CastID, book_cast.BookID).
			Attrs(map[string]interface{}{
				"cast_id": book_cast.CastID,
				"book_id": book_cast.BookID,
			}).
			FirstOrCreate(&record).Error; err != nil {
				return fmt.Errorf("seed books_cast for %d using %q: %w", book_cast.CastID, book_cast.CastID, err)
			}
		}

		return nil
	})
}
