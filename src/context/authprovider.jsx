import React, { useContext, useState } from 'react'
import { createContext } from 'react'

export const Authcontext = createContext()

const Authprovider = ({children}) => {

    const initalauthuser = localStorage.getItem("Users")
    const [Authuser, setAuthuser] = useState(
        initalauthuser? JSON.parse(initalauthuser):undefined
    );

  return (
   <Authcontext.Provider value={[Authuser,setAuthuser]}>
{children}
   </Authcontext.Provider>
  )
}

export default Authprovider
export const useAuth = ()=> useContext(Authcontext)
