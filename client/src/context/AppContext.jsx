import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from 'react-toastify'


export const AppContent = createContext()

export const AppContextProvider = (props)=>{

    axios.defaults.withCredentials = true;

    // Ensure backendUrl is properly formatted and has a fallback
    const rawBackendUrl = import.meta.env.VITE_BACKEND_URL
    const backendUrl = rawBackendUrl 
        ? (rawBackendUrl.endsWith('/') ? rawBackendUrl : rawBackendUrl + '/')
        : 'http://localhost:4000/'
    
    const [isLoggedin, setIsLoggedin] = useState(() => {
        // Initialize from localStorage to persist login state
        return localStorage.getItem('isLoggedin') === 'true'
    })
    const [userData, setUserData] = useState(false)

    const getAuthState = async ()=>{
        try {
            const {data} = await axios.get(backendUrl + 'api/auth/is-auth')
            if(data.success){
                setIsLoggedin(true)
                localStorage.setItem('isLoggedin', 'true')
                getUserData()
            } else {
                setIsLoggedin(false)
                localStorage.removeItem('isLoggedin')
            }
        } catch (error) {
            // Don't show error for 401 (unauthorized) - it's expected when not logged in
            if(error.response && error.response.status !== 401){
                toast.error(error.message)
            }
            setIsLoggedin(false)
            localStorage.removeItem('isLoggedin')
        }
    }

    const getUserData = async ()=>{
        try {
            const {data} = await axios.get(backendUrl + 'api/user/data')
            if(data.success){
                setUserData(data.userData)
            } else {
                setUserData(false)
                toast.error(data.message)
            }
        } catch (error) {
            // Don't show error for 401 (unauthorized)
            if(error.response && error.response.status !== 401){
                toast.error(error.message)
            }
            setUserData(false)
        }
    }

    useEffect(()=> {
        getAuthState();
    },[])

    const value = {
        backendUrl,
        isLoggedin, setIsLoggedin,
        userData, setUserData,
        getUserData
    }

    return (
        <AppContent.Provider value={value}>
            {props.children}
        </AppContent.Provider>
    )

}                         