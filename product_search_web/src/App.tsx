import { useEffect, useState } from 'react'
import axios from 'axios'
import { getCategories, getProducts, getTags } from './api'
import type { Category, Product, Tag } from './types'
import SearchInput from './components/SearchInput'
import CategorySelect from './components/CategorySelect'
import TagMultiSelect from './components/TagMultiSelect'
import './App.css'

const SEARCH_DEBOUNCE_MS = 300

function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

function App() {
  const [categories, setCategories] = useState<Category[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  const [filtersError, setFiltersError] = useState<string | null>(null)

  const [categoryId, setCategoryId] = useState<number | null>(null)
  const [tagIds, setTagIds] = useState<number[]>([])
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search.trim(), SEARCH_DEBOUNCE_MS)

  // The result of the most recent request that finished, tagged with the filters it was for
  const [result, setResult] = useState<{ key: string; products: Product[]; error: string | null }>({
    key: '',
    products: [],
    error: null,
  })
  const requestKey = JSON.stringify([debouncedSearch, categoryId, tagIds])
  const loading = result.key !== requestKey
  const { products, error: productsError } = result

  // Load the filter options once
  useEffect(() => {
    Promise.all([getCategories(), getTags()])
      .then(([categories, tags]) => {
        setCategories(categories)
        setTags(tags)
      })
      .catch(() => setFiltersError('Could not load categories and tags.'))
  }, [])

  // Reload products whenever a filter changes
  useEffect(() => {
    // Cancel the previous request so an older, slower response can't overwrite a newer one
    const controller = new AbortController()

    getProducts({ search: debouncedSearch, categoryId, tagIds }, controller.signal)
      .then((products) => setResult({ key: requestKey, products, error: null }))
      .catch((err) => {
        if (axios.isCancel(err)) return
        setResult({ key: requestKey, products: [], error: 'Could not load products.' })
      })

    return () => controller.abort()
  }, [requestKey, debouncedSearch, categoryId, tagIds])

  const hasFilters = search !== '' || categoryId !== null || tagIds.length > 0
  const clearFilters = () => {
    setSearch('')
    setCategoryId(null)
    setTagIds([])
  }

  return (
    <div className="product-page">
      <h1>Products</h1>

      <div className="filters" aria-label="Filters">
        <SearchInput value={search} onChange={setSearch} />
        <CategorySelect categories={categories} value={categoryId} onChange={setCategoryId} />
        <TagMultiSelect tags={tags} value={tagIds} onChange={setTagIds} />
        {filtersError && <p role="alert" className="error">{filtersError}</p>}
      </div>

      <div aria-label="Results" aria-busy={loading}>
        <div className="results-header">
          <span>{loading ? 'Loading…' : `${products.length} product${products.length === 1 ? '' : 's'}`}</span>
          {hasFilters && (
            <button type="button" className="filter-clear" onClick={clearFilters}>
              Clear all filters
            </button>
          )}
        </div>

        {productsError ? (
          <p role="alert" className="error">{productsError}</p>
        ) : !loading && products.length === 0 ? (
          <p className="empty">No products match these filters.</p>
        ) : (
          <ul className="product-list">
            {products.map((product) => (
              <li key={product.id} className="product-card">
                <div className="product-header">
                  <h2>{product.name}</h2>
                  <span className="product-price">${product.price}</span>
                </div>
                {product.category && <p className="product-category">{product.category.name}</p>}
                {product.description && <p>{product.description}</p>}
                {product.tags && product.tags.length > 0 && (
                  <ul className="product-tags">
                    {product.tags.map((tag) => (
                      <li key={tag.id}>{tag.name}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
