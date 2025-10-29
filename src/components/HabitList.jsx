import React from 'react'
import HabitItem from './HabitItem'

export default function HabitList({ habits, toggleComplete, deleteHabit }) {
  if (!habits.length) {
    return <p className="empty">📭 No habits created yet!</p>
  }

  return (
    <div className="habit-list">
      {habits.map((h) => (
        <HabitItem
          key={h.id}
          habit={h}
          onToggle={() => toggleComplete(h.id)}
          onRemove={() => deleteHabit(h.id)}
        />
      ))}
    </div>
  )
}


