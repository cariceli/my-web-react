export interface Product {
  id: number
  name: string
  num: number
  detail: string
  mainImage: string
  createdAt: string
  updatedAt: string
}

export interface ProductImage {
  id: number
  productId: number
  url: string
  createdAt: string
  updatedAt: string
}

export interface ProductDetail extends Product {
  images: ProductImage[]
}
