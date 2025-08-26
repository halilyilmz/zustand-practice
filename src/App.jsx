import React from 'react'
import Column from './conponents/Column'

const App = () => {
  
  return (
    <div className='w-full gap-10 flex justify-center align-start relative'>
      <Column state="PLANNED" />
      <Column state="ONGOING"/>
      <Column state="DONE"/>
    </div>
  )
}

export default App