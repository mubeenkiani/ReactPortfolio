import React from 'react'
import { RouterProvider } from 'react-router'
import { router } from './route/router'
import bg from './assets/bg.mp4' 

const App = () => {
  return (
    <div className="app-wrapper">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="background-video"
      >
        <source src={bg} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="app-content">
        <RouterProvider router={router} />
      </div>
    </div>
  )
}

export default App
