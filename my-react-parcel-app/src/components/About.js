import React from 'react'
import User from './User'
import UserClass from './UserClass'

export default function About() {
  return (
    <div>
       <h1>About Us</h1>
       <p>This is a simple React application demonstrating restaurant listings.</p>
       <p>Built with React, Parcel, and a mock API for restaurant data.</p>
       <p>Feel free to explore the code and contribute!</p>
       <User/>
       <UserClass/>
    </div>
  )
}
