package main

import (
	"gorm.io/gorm"
)

type SpellsService struct {
	db 	*gorm.DB
}

func NewSpellsService(db *gorm.DB) *SpellsService {
	return &SpellsService{db: db}
}

// Return all spells
func (s *SpellsService) GetAll() ([]Spell, error) {
	spells := make([]Spell, 0)

	if error := s.db.Order("id").
		Preload("Casts.Wizard").
		Preload("Casts.Occurences.Book").
		Find(&spells).Error; error != nil {
		return nil, error
	}

	return spells, nil
}

// Return a spell
func (s *SpellsService) GetSpellByID(id uint) (*Spell, error) {
	var spell Spell
	err := s.db.
		Preload("Category").
		Preload("Casts.Wizard").
		Preload("Casts").
		Preload("Casts.Occurences.Book").
		First(&spell, id).Error
	if err != nil {
		return nil, err
	}

	return &spell, nil
}

// Return a wizard/witch's spells
func (s *SpellsService) GetSpellsByWizard(name string) ([]Spell, error) {
	var spells []Spell

	err := s.db.
		Preload("Wizards.House").
		Preload("Wizards.Casts.Spells.Category").
		Error
	if err != nil {
		return nil, err
	}

	return spells, nil
}

// Return Wizards
func (s *SpellsService) GetWizards() ([]Wizard, error) {
	var wizards []Wizard

	err := s.db.
		Preload("House").
		Preload("Casts.Spell.Category").
		Preload("Casts.Occurences.Book").
		Find(&wizards).
		Error

	if err != nil {
		return nil, err
	}

	return wizards, nil
}