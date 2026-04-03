import React from 'react'
import ReactDOM from 'react-dom/client'
import Pomodoro from './Pomodoro'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Pomodoro />
  </React.StrictMode>,
)

if(module.hot){
  module.hot.accept();
}