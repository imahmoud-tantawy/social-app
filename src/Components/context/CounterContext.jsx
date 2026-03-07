import React, { createContext, createElement, useState } from 'react'
export const CounterContext = createContext()
export default function CounterContextProvider({children}) {
    const [counter ,setCounter]=useState (50)
  return <CounterContext.Provider value ={{counter , setCounter}}>
    {children}
  </CounterContext.Provider>
}
