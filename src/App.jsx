import React, { useEffect, useState } from 'react'
import HabitForm from './components/HabitForm'
import HabitList from './components/HabitList'
import './App.css'
import './index.css'

const LOCAL_KEY = 'habit_builder_data_v1'

export default function App() {
  const [habits, setHabits] = useState([])

  // Load data from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY)
      if (raw) setHabits(JSON.parse(raw))
    } catch (err) {
      console.error('Failed to parse localStorage data:', err)
    }
  }, [])

  // Save data to localStorage whenever habits change
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(habits))
  }, [habits])

  // Add a new habit
  const addHabit = (newHabit) => {
    console.log('✅ New habit added:', newHabit)
    setHabits([...habits, newHabit])
  }

  // Delete a habit
  const deleteHabit = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id))
  }

  // Toggle habit completion
  const toggleComplete = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    )
  }

  return (
    <div className="container">
      <h1>Habit Builder</h1>
      <p>Build small habits every day — one small step at a time 🚀</p>

      {/* Add Habit Form */}
      <HabitForm addHabit={addHabit} />

      {/* Habit List */}
      {habits.length > 0 ? (
        <HabitList
          habits={habits}
          deleteHabit={deleteHabit}
          toggleComplete={toggleComplete}
        />
      ) : (
        <p>📋 No habits created yet!</p>
      )}

      <p style={{ textAlign: 'center', fontSize: '0.9rem', marginTop: '15px' }}>
        💾 Your data is saved in your browser’s localStorage
      </p>
    </div>
  )
}



