package main

type Spell struct {
	ID          uint           `json:"id" gorm:"primaryKey"`
	Name        string         `json:"name" gorm:"not null"`
	Incantation *string        `json:"incantation"`
	CategoryID  *uint          `json:"category_id"`
	Category    *SpellCategory `json:"category"`
	Casts       []Cast         `json:"casts"`
}

type SpellCategory struct {
	ID   uint   `json:"id" gorm:"primaryKey"`
	Name string `json:"name" gorm:"not null;uniqueIndex"`
}

type Wizard struct {
	ID      uint   `json:"id" gorm:"primaryKey"`
	Name    string `json:"name"`
	HouseID uint   `json:"house_id"`
	House   House  `json:"house"`
	Casts   []Cast `json:"casts" gorm:"foreignKey:WizardID"`
}

type House struct {
	ID   uint   `json:"id" gorm:"primaryKey"`
	Name string `json:"name" gorm:"not null"`
}

type Book struct {
	ID    uint   `gorm:"primaryKey" json:"id"`
	Title string `json:"title"`
}

type Cast struct {
	ID uint `json:"id" gorm:"primaryKey"`

	SpellID uint  `json:"spell_id" gorm:"not null;index"`
	Spell   Spell `json:"spell"`

	WizardID uint   `json:"wizard_id" gorm:"not null;index"`
	Wizard   Wizard `json:"wizard"`

	// BookID		uint		`json:"book_id" gorm:"not null;index"`
	// Book 		Book		`json:"book"`
	Occurences []BookCast `json:"occurences" gorm:"foreignKey:CastID"`
}

type BookCast struct {
	ID         uint `json:"id" gorm:"primaryKey"`
	CastID     uint `json:"cast_id" gorm:"not null;index"`
	BookID     uint `json:"book_id" gorm:"not null;index"`
	Book       Book `json:"book"`
	PageNumber *int `json:"page_number"`
}

func (BookCast) TableName() string {
	return "books_casts"
}
