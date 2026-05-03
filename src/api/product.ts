import request from '@/utils/request'
import { Product, ProductDetail } from '@/types/product'

export const searchProducts = (name?: string) => {
  return request.get<{ code: number; data: Product[] }>('/product/search', {
    params: name ? { name } : {},
  })
}

export const batchAddProducts = (formData: FormData) => {
  return request.post<{ code: number; msg: string; data: Product[] }>(
    '/product/batchAdd',
    formData,
  )
}

export const getProductDetail = (id: number) => {
  return request.get<{ code: number; data: ProductDetail }>(`/product/detail/${id}`)
}
