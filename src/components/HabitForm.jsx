import React, { useState } from 'react'

export default function HabitForm({ addHabit }) {
  const [title, setTitle] = useState('')
  const [frequency, setFrequency] = useState('Daily')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim()) return alert('Please enter a habit name!')

    const newHabit = {
      id: Date.now(),
      title,
      frequency,
      completed: false,
    }

    addHabit(newHabit)
    setTitle('')
    setFrequency('Daily')
  }

  return (
    <form onSubmit={handleSubmit} className="habit-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter your habit..."
      />

      <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
        <option>Daily</option>
        <option>Weekly</option>
        <option>Monthly</option>
      </select>

      <button type="submit">Add</button>
    </form>
  )
}


