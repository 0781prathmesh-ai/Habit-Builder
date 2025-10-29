import React from 'react'

export default function HabitItem({ habit, onToggle, onRemove }) {
  return (
    <div
      className="habit-item"
      style={{
        textDecoration: habit.completed ? 'line-through' : 'none',
        opacity: habit.completed ? 0.6 : 1,
      }}
    >
      <div>
        <h3>{habit.title}</h3>
        <small>
          {habit.frequency} • {habit.completed ? 'Done ✅' : 'Pending ⏳'}
        </small>
      </div>

      <div className="actions">
        <button onClick={onToggle}>
          {habit.completed ? 'Undo 🔁' : 'Did it ✅'}
        </button>
        <button className="remove" onClick={onRemove}>
          Remove ❌
        </button>
      </div>
    </div>
  )
}


