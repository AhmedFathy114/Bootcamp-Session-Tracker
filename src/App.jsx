import { useState } from 'react';
import './App.css'
import Form from './components/Form'
import List from './components/List'
import Progress from './components/Progress'

const sessions = [
  {
    id: 1,
    title: "Introduction to Web Development",
    date: "2026-06-15",
    topic: "HTML & CSS Basics",
    instructor: "Jana Ahmed",
    completed: true,
  },
  {
    id: 2,
    title: "JavaScript Fundamentals",
    date: "2026-06-20",
    topic: "DOM & Events",
    instructor: "Abdelrhman Karam",
    completed: true,
  },
  {
    id: 3,
    title: "Advanced JavaScript",
    date: "2026-06-25",
    topic: "ES6+ & Asynchronous JS",
    instructor: "Ahmed Sarg",
    completed: false,
  },
  {
    id: 4,
    title: "React Getting Started",
    date: "2026-07-02",
    topic: "Components & Props",
    instructor: "Ibrahim Belal",
    completed: false,
  },
];

function App() {

  const [data , setData] = useState(sessions);

  const completed = data.filter(d => d.completed).length;
  const all = data.length;

  function handleCompeleted(id){
      setData(data => data.map(session =>
        session?.id === id ? {...session,completed:!session.completed} : session
      ))
  }

  function handleDelete(id){
      setData(data => data.filter(session =>
        session?.id !== id 
      ))
  }

  function handleAddSession(session){
      setData(data => [...data,session])
  }

  return (
    <>
      <div className='app-container'>
        <h1 className='main-title'>Bootcamp Session Tracker</h1>
        <Progress completed={completed} all={all}/>
        <Form data={data} handleAddSession={handleAddSession}/>
        <List data={data} handleCompeleted={handleCompeleted} handleDelete={handleDelete} all={all}/>
      </div>
    </>
  )
}

export default App
