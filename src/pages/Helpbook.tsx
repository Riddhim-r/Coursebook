import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

type HelpbookProps = {
  role: 'admin' | 'user'
}

type HelpEntry = {
  id: string
  title: string
  tags: string[]
  steps: string[]
}

const Helpbook = ({ role }: HelpbookProps) => {
  const [entries, setEntries] = useState<HelpEntry[]>([])
  const [activeTag, setActiveTag] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const [title, setTitle] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const [stepsText, setStepsText] = useState('')
  const [tagSearch, setTagSearch] = useState('')
  const [tagDropdownOpen, setTagDropdownOpen] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadEntries = async () => {
      const { data, error } = await supabase
        .from('helpbook_entries')
        .select('id, title, tags, steps')
        .order('created_at', { ascending: false })

      if (error) {
        console.error(error)
        setError('Unable to load helpbook entries. Check Supabase policies.')
        setIsLoading(false)
        return
      }

      const items = (data ?? []).map((entry) => ({
        id: String(entry.id),
        title: entry.title as string,
        tags: (entry.tags as string[]) ?? [],
        steps: (entry.steps as string[]) ?? [],
      }))

      setEntries(items)
      setIsLoading(false)
    }

    loadEntries()
  }, [])

  useEffect(() => {
    if (activeTag !== 'all') {
      const stillExists = entries.some((entry) => entry.tags.includes(activeTag))
      if (!stillExists) {
        setActiveTag('all')
      }
    }
  }, [entries, activeTag])

  const allTags = useMemo(() => {
    const tagSet = new Set<string>()
    entries.forEach((entry) => entry.tags.forEach((tag) => tagSet.add(tag)))
    if (selectedTag.trim()) {
      tagSet.add(selectedTag.trim())
    }
    return Array.from(tagSet).sort()
  }, [entries, selectedTag])

  const filteredTags = useMemo(() => {
    const query = tagSearch.trim().toLowerCase()
    if (!query) {
      return allTags
    }
    return allTags.filter((tag) => tag.toLowerCase().includes(query))
  }, [allTags, tagSearch])

  const visibleEntries = useMemo(() => {
    if (activeTag === 'all') {
      return entries
    }
    return entries.filter((entry) => entry.tags.includes(activeTag))
  }, [entries, activeTag])

  const resetForm = () => {
    setTitle('')
    setSelectedTag('')
    setStepsText('')
    setEditingId(null)
    setError('')
    setTagSearch('')
    setTagDropdownOpen(false)
  }

  const handleAddTag = () => {
    const trimmed = tagSearch.trim()
    if (!trimmed) {
      return
    }
    setSelectedTag(trimmed)
    setTagDropdownOpen(false)
    setTagSearch('')
  }

  const handleSubmit = async () => {
    setError('')
    if (!title.trim()) {
      setError('Give the entry a name.')
      return
    }
    if (!selectedTag.trim()) {
      setError('Pick a tag before saving.')
      return
    }
    const steps = stepsText
      .split('\n')
      .map((step) => step.trim())
      .filter(Boolean)

    if (steps.length === 0) {
      setError('Add at least one step.')
      return
    }

    if (editingId) {
      const { error } = await supabase
        .from('helpbook_entries')
        .update({
          title: title.trim(),
          tags: [selectedTag.trim()],
          steps,
        })
        .eq('id', editingId)

      if (error) {
        console.error(error)
        setError('Could not update entry. Check Supabase policies.')
        return
      }

      setEntries((prev) =>
        prev.map((entry) =>
          entry.id === editingId
            ? {
                ...entry,
                title: title.trim(),
                tags: [selectedTag.trim()],
                steps,
              }
            : entry,
        ),
      )
    } else {
      const { data, error } = await supabase
        .from('helpbook_entries')
        .insert({
          title: title.trim(),
          tags: [selectedTag.trim()],
          steps,
        })
        .select('id, title, tags, steps')
        .single()

      if (error) {
        console.error(error)
        setError('Could not save entry. Check Supabase policies.')
        return
      }

      if (data) {
        setEntries((prev) => [
          {
            id: String(data.id),
            title: data.title as string,
            tags: (data.tags as string[]) ?? [],
            steps: (data.steps as string[]) ?? [],
          },
          ...prev,
        ])
      }
    }

    resetForm()
    setShowForm(false)
  }

  const handleEdit = (entry: HelpEntry) => {
    setShowForm(true)
    setEditingId(entry.id)
    setTitle(entry.title)
    setSelectedTag(entry.tags[0] ?? '')
    setStepsText(entry.steps.join('\n'))
    setError('')
  }

  const handleDelete = async (entryId: string) => {
    const confirmed = window.confirm('Deletion is permanent. Do you want to delete this entry?')
    if (!confirmed) {
      return
    }

    const { error } = await supabase.from('helpbook_entries').delete().eq('id', entryId)

    if (error) {
      console.error(error)
      setError('Could not delete entry. Check Supabase policies.')
      return
    }

    setEntries((prev) => prev.filter((entry) => entry.id !== entryId))
    if (editingId === entryId) {
      resetForm()
      setShowForm(false)
    }
  }

  return (
    <div className="page">
      <header className="top-nav">
        <div className="brand">
          <span className="brand-text">Coursebook</span>
        </div>
        <div className="nav-actions">
          <Link className="btn ghost" to={role === 'admin' ? '/admin' : '/user'}>
            Back
          </Link>
        </div>
      </header>

      <div className="content">
        <div className="page-header">
          <div>
            <h1>Helpbook</h1>
            <p>Searchable fixes and step-by-step solutions.</p>
          </div>
          <button
            className="btn primary"
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev)
              if (showForm) {
                resetForm()
              }
            }}
          >
            Add some wisdom m'lord!
          </button>
        </div>

        <div className="tag-bar">
          <button
            type="button"
            className={activeTag === 'all' ? 'tag-chip active' : 'tag-chip'}
            onClick={() => setActiveTag('all')}
          >
            all
          </button>
          {allTags.map((tag) => (
            <button
              type="button"
              className={activeTag === tag ? 'tag-chip active' : 'tag-chip'}
              key={tag}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {showForm ? (
          <div className="card form-grid">
            <label className="field">
              <span>What’s bugging you?</span>
              <input value={title} onChange={(event) => setTitle(event.target.value)} />
            </label>

            <div className="field">
              <span>What domain does it fall into?</span>
              <div className="tag-dropdown">
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setTagDropdownOpen((prev) => !prev)}
                >
                  {selectedTag ? `Tag: ${selectedTag}` : 'Pick a tag'}
                </button>

                {tagDropdownOpen ? (
                  <div className="dropdown-panel">
                    <input
                      type="text"
                      placeholder="Search tags"
                      value={tagSearch}
                      onChange={(event) => setTagSearch(event.target.value)}
                    />
                    <div className="dropdown-list">
                      {filteredTags.length === 0 ? <p className="muted">No tags found.</p> : null}
                      {filteredTags.map((tag) => (
                        <button
                          type="button"
                          key={tag}
                          className="dropdown-item"
                          onClick={() => {
                            setSelectedTag(tag)
                            setTagDropdownOpen(false)
                            setTagSearch('')
                          }}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                    <button type="button" className="btn primary" onClick={handleAddTag}>
                      Add new tag
                    </button>
                  </div>
                ) : null}
              </div>
            </div>

            <label className="field">
              <span>And how will you solve it?</span>
              <textarea
                rows={5}
                placeholder="Write each step on a new line"
                value={stepsText}
                onChange={(event) => setStepsText(event.target.value)}
              />
            </label>

            {error ? <p className="error">{error}</p> : null}

            <div className="form-actions">
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  resetForm()
                  setShowForm(false)
                }}
              >
                Cancel
              </button>
              <button type="button" className="btn primary" onClick={handleSubmit}>
                {editingId ? 'Save Changes' : 'Save Entry'}
              </button>
            </div>
          </div>
        ) : null}

        {isLoading ? <div className="card">Loading helpbook...</div> : null}

        <div className="stack">
          {visibleEntries.map((entry) => (
            <div className="card" key={entry.id}>
              <div className="card-head">
                <h3>{entry.title}</h3>
                <div className="pill-row">
                  {entry.tags.map((tag) => (
                    <span className="pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="steps">
                {entry.steps.map((step, index) => (
                  <p className="step-line" key={`${entry.id}-${index}`}>{`Step-${index + 1}: ${step}`}</p>
                ))}
              </div>
              <div className="card-actions">
                <button className="btn ghost" type="button" onClick={() => handleEdit(entry)}>
                  Edit
                </button>
                {role === 'admin' ? (
                  <button className="btn danger" type="button" onClick={() => handleDelete(entry.id)}>
                    Delete
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Helpbook
