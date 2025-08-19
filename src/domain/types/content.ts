export type TechnologyView = {
  slug: string
  name: string
  category: string
  type: string
  parents?: string[]
}

export type ProductTypeView = {
  slug: string
  name: string
  subtypes?: string[]
  required_categories?: string[]
  required_types?: string[]
}

export type ContentView = {
  product_types: ProductTypeView[]
  technologies: TechnologyView[]
  perks: string[]
  features: string[]
}


