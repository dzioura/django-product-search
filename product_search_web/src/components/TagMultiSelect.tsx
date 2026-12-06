import type { Tag } from '../types'
import './filters.css'

type TagMultiSelectProps = {
  tags: Tag[]
  /** Ids of the selected tags. */
  value: number[]
  onChange: (value: number[]) => void
  label?: string
}

function TagMultiSelect({
  tags,
  value,
  onChange,
  label = 'Tags',
}: TagMultiSelectProps) {

  const toggle = (tagId: number) => {
    onChange(value.includes(tagId) ? value.filter((id) => id !== tagId) : [...value, tagId])
  }

  return (
    <fieldset className="filter-field">
      <div className="filter-label-row">
        <legend className="filter-label">
          {label}
        </legend>
        {value.length > 0 && (
          <button
            type="button"
            className="filter-clear"
            onClick={() => onChange([])}
          >
            Clear ({value.length})
          </button>
        )}
      </div>
      <div role="group" className="tag-list">
        {tags.map((tag) => {
          const selected = value.includes(tag.id)
          return (
            <button
              key={tag.id}
              type="button"
              className="tag-chip"
              aria-pressed={selected}
              onClick={() => toggle(tag.id)}
            >
              {tag.name}
            </button>
          )
        })}
        {tags.length === 0 && <span className="filter-empty">No tags</span>}
      </div>
    </fieldset>
  )
}

export default TagMultiSelect
