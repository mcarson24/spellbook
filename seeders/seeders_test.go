package seeders

import (
	"path/filepath"
	"testing"

	"changeme/migrations"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

func TestMigrationsAndSeedsAreRepeatable(t *testing.T) {
	db, err := gorm.Open(sqlite.Open(filepath.Join(t.TempDir(), "test.db")+"?_foreign_keys=on"), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	sqlDB, err := db.DB()
	if err != nil {
		t.Fatal(err)
	}
	defer sqlDB.Close()
	sqlDB.SetMaxOpenConns(1)

	// Existing records must retain their IDs and user-edited data.
	for i := 0; i < 2; i++ {
		if err := migrations.Run(db); err != nil {
			t.Fatal(err)
		}
		if i == 0 {
			if err := db.Exec(`INSERT INTO houses (id, name) VALUES (42, 'Gryffindor');
				INSERT INTO spells (id, name, incantation)
				VALUES (99, 'Disarming Charm', 'User edit');`).Error; err != nil {
				t.Fatal(err)
			}
		}
		if err := Run(db); err != nil {
			t.Fatal(err)
		}
	}

	for table, want := range map[string]int64{
		"houses": 4, "books": 7, "spell_categories": 5, "spells": 2, "migrations": 3,
	} {
		var count int64
		if err := db.Table(table).Count(&count).Error; err != nil {
			t.Fatal(err)
		}
		if count != want {
			t.Errorf("%s count = %d, want %d", table, count, want)
		}
	}
	var houseID uint
	if err := db.Table("houses").Select("id").Where("name = ?", "Gryffindor").Scan(&houseID).Error; err != nil {
		t.Fatal(err)
	}
	if houseID != 42 {
		t.Errorf("existing house ID changed: %d", houseID)
	}
	var incantation string
	if err := db.Table("spells").Select("incantation").Where("id = ?", 99).Scan(&incantation).Error; err != nil {
		t.Fatal(err)
	}
	if incantation != "User edit" {
		t.Errorf("existing spell overwritten: %q", incantation)
	}
	if err := db.Exec("UPDATE spells SET category_id = 999 WHERE id = 99").Error; err == nil {
		t.Error("invalid category foreign key was accepted")
	}
}
