package main

import (
	"flag"
	"fmt"
	"log"
	"os"
	"path/filepath"

	"changeme/migrations"
	"changeme/seeders"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

func main() {
	if err := run(); err != nil {
		log.Fatal(err)
	}
}

func run() error {
	dbPath := flag.String("db", "", "SQLite file (defaults to the application's database)")
	seed := flag.Bool("seed", false, "insert missing starter data after migration")
	flag.Parse()

	if *dbPath == "" {
		configDir, err := os.UserConfigDir()
		if err != nil {
			return err
		}
		*dbPath = filepath.Join(configDir, "spells", "spells.db")
	}
	if err := os.MkdirAll(filepath.Dir(*dbPath), 0700); err != nil {
		return err
	}
	db, err := gorm.Open(sqlite.Open(*dbPath+"?_foreign_keys=on&_busy_timeout=5000"), &gorm.Config{})
	if err != nil {
		return err
	}
	sqlDB, err := db.DB()
	if err != nil {
		return err
	}
	defer sqlDB.Close()
	sqlDB.SetMaxOpenConns(1)

	if err := migrations.Run(db); err != nil {
		return fmt.Errorf("migrate: %w", err)
	}
	fmt.Printf("Migrations complete: %s\n", *dbPath)
	if *seed {
		if err := seeders.Run(db); err != nil {
			return fmt.Errorf("seed: %w", err)
		}
		fmt.Println("Starter data seeded.")
	}
	return nil
}
