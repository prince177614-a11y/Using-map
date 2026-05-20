import React from 'react'
import Utils from './component/utils'

const App = () => {
  const language = ["Hindi", "English", "Math"]
  return (
    <div>
     
     <ul>
      {
        language.map((value , index) => {
          return(
            <li key={index}>(value)</li>
          )
        })
      }
     </ul>
      
    </div>
  )
}

export default App
