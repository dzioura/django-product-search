import './filters.css'

type SearchInputProps = {
  value: string
  onChange: (value: string) => void
  label?: string
  placeholder?: string
}

function SearchInput({
  value,
  onChange,
  label = 'Search',
  placeholder = 'Search products…',
}: SearchInputProps) {

  return (
    <div className="filter-field">
      <label className="filter-label">
        {label}
      <div className="search-wrapper">
        <input
          type="search"
          className="filter-control"
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button
            type="button"
            className="search-clear"
            aria-label="Clear search"
            onClick={() => onChange('')}
          >
            ×
          </button>
        )}
      </div>
      </label>
    </div>
  )
}

export default SearchInput
