import React, { useState } from 'react'
import ProfileInfo from './ProfileInfo'
import { Link , useNavigate } from 'react-router-dom'
import SearchBar from './SearchBar';

const Navbar = ({ userInfo , onSearchNote, handleClearSearch}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const onLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  const handleSearch = () => {
    if(searchQuery){
      onSearchNote(searchQuery)
    }
  };

  const onClearSearch = () => {
    setSearchQuery("");
    handleClearSearch()
  };


  return (
    <div className='bg-slate-600 flex items-center justify-between px-6 py-2 drop-shadow-2xl'>
       <Link to='/dashbord' > <h2 className='text-2xl font-medium py-2'>NotesPad</h2> 
       </Link> 

       <SearchBar 
       value={searchQuery}
       onChange={({target}) => {
        setSearchQuery(target.value)
       }}
       handleSearch={handleSearch}
       onClearSearch={onClearSearch}

        />

       { userInfo && ( < ProfileInfo userInfo={userInfo} onLogout={onLogout} /> )}

    </div>
  )
}

export default Navbar