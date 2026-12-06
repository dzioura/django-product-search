import type { Category } from '../types'
import './filters.css'

type CategorySelectProps = {
  categories: Category[]
  value: number | null
  onChange: (value: number | null) => void
  label?: string
}

function CategorySelect({
  categories,
  value,
  onChange,
  label = 'Category',
}: CategorySelectProps) {

  return (
    <div className="filter-field">
      <label className="filter-label">
        {label}
      <select
        className="filter-control"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      </label>
    </div>
  )
}

export default CategorySelect
