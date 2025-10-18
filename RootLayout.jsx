import { useContext, useState } from 'react';
import {Link, NavLink, Outlet} from 'react-router-dom'
import { GlobalContext } from './context/Context';
import { FaSun } from "react-icons/fa";
import { FaRegMoon } from "react-icons/fa";
import Logout from './logout/Logout';

const RootLayout = () => {
    const {mode} = useContext(GlobalContext);
    const {setMode} = useContext(GlobalContext);
    const {userdata} = useContext(GlobalContext);

    const handleClick = () =>{
      setMode(!mode);
    }
    const [logout, setLogout] = useState(false);

    const handleYesLogout = () =>{
      setLogout(!logout);
    }

    const handleNoLogout = () =>{
      setLogout(false);

    }

  return (
    <div >
        <nav className="bg-gray-800 p-4 shadow-2xl h-[60px] flex items-center w-full fixed z-1 top-0">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="text-white font-bold text-xl hover:text-indigo-300 transition-colors"><img src="https://cdn-icons-png.flaticon.com/512/7692/7692809.png" alt="" className='h-[40px] w-[60px]' /></Link>
          
      <div className='flex gap-10 items-center'>
            <NavLink className={({isActive})=>isActive?"text-green-500 animate-bounce font-bold":"text-white font-bold"} to="/" >Home</NavLink>
            <NavLink className={({isActive})=>isActive?"text-green-500 animate-bounce font-bold":"text-white font-bold"} to="add-todo" >Add Todo</NavLink>
            <NavLink className={({isActive})=>isActive?"text-green-500 animate-bounce font-bold":"text-white font-bold"} to="about" >About</NavLink>
            {
              userdata.loggedEmail && <button className='text-white border-2 bg-amber-300 p-1 rounded-2xl font-bold border-amber-900 w-[80px]' onClick={handleYesLogout}>Log Out</button>
            }
            <div className='h-[40px] w-[50px] rounded-2xl bg-pink-500 flex items-center justify-center text-amber-50' onClick={handleClick}>{mode?<FaSun />:<FaRegMoon />}</div>
      </div>
        </div>
      </nav>
            {
              logout && <Logout handleNoLogout={handleNoLogout} ></Logout>
            }
      <main>
        <Outlet /> 
      </main>
    </div>
  )
}

export default RootLayout