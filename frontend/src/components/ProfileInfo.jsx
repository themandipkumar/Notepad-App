import React from 'react'
import { getInitials } from '../Utils/Helper'

const ProfileInfo = ({ userInfo, onLogout}) => {
  return (
    <div className="flex items-center gap-3">
        <div className="w-12 h-12 flex items-center bg-primary rounded-full justify-center">
            {getInitials(userInfo?.fullName)}
        </div>

        <div className="">
            <p className="text-sm font-medium">{userInfo?.fullName}</p>
            <button className='text-sm cursor-pointer text-slate-200 underline' onClick={onLogout}>
                Logout
            </button>
        </div>
    </div>
  )
}

export default ProfileInfo