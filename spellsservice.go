package main

type Spell struct {
	ID			int64 	`json:"id"`
	Name		string	`json:"name"`
	Incantation	string 	`json:"incantation"`
}

type SpellsService struct {
	spells []Spell
}

// Return all spells
func (s *SpellsService) GetAll() []Spell {
	return s.spells
}