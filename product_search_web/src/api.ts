import axios from 'axios'
import type { Category, Product, Tag } from './types'

const api = axios.create({
  baseURL: 'http://localhost:8000',
})

export type ProductFilters = {
  search: string
  categoryId: number | null
  tagIds: number[]
}

export async function getCategories(): Promise<Category[]> {
  const { data } = await api.get<Category[]>('/category')
  return data
}

export async function getTags(): Promise<Tag[]> {
  const { data } = await api.get<Tag[]>('/tags')
  return data
}

export async function getProducts(filters: ProductFilters, signal?: AbortSignal): Promise<Product[]> {
  const params = new URLSearchParams()
  if (filters.search) params.append('search', filters.search)
  if (filters.categoryId !== null) params.append('category', String(filters.categoryId))
  filters.tagIds.forEach((id) => params.append('tag', String(id)))

  const { data } = await api.get<Product[]>('/product', { params, signal })
  return data
}

export default api
