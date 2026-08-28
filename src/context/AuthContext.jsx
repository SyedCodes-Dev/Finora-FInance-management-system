import {createContext,useContext,useEffect,useState} from 'react';
import {api} from '../lib/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{if(localStorage.getItem('finora_token')) api('/auth/me').then(d=>setUser(d.user)).catch(()=>localStorage.removeItem('finora_token')).finally(()=>setLoading(false));else setLoading(false)},[]);
 const login=async(email,password)=>{const d=await api('/auth/login',{method:'POST',body:JSON.stringify({email,password})});localStorage.setItem('finora_token',d.token);setUser(d.user);return d.user};
 const signup=async(name,email,password)=>{const d=await api('/auth/signup',{method:'POST',body:JSON.stringify({name,email,password})});localStorage.setItem('finora_token',d.token);setUser(d.user);return d.user};
 const logout=()=>{localStorage.removeItem('finora_token');setUser(null)};
 return <AuthContext.Provider value={{user,loading,login,signup,logout}}>{children}</AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
