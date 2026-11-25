package main

import (
	"math/rand"
)

type Spell struct {
	ID			int64 	`json:"id"`
	Name		string	`json:"name"`
	Incantation	string 	`json:"incantation"`
}

type SpellsService struct {
	spells []Spell
}

func NewSpellsService() *SpellsService {
	s := &SpellsService{
		spells: make([]Spell, 0),
	}

	s.spells = append(s.spells, Spell{
		ID:          int64(generateID()),
		Name:        "Disarming Charm",
		Incantation: "Expelliarmus",
	})

	return s
}

// Return all spells
func (s *SpellsService) GetAll() []Spell {
	return s.spells
}

func generateID() int {
	return rand.Intn(1000)
}