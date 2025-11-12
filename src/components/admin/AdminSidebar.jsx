import React from 'react'
import { assets } from '../../assets/assets'
import { icons, LayoutDashboardIcon, ListIcon, PlusSquareIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export const AdminSidebar = () => {

    const user = {
        firstName: 'Admin',
        lastName: 'User',
        imageUrl: assets.profile
    }

    const adminNavlinks = [
        {name: "Dashboard", path: '/admin', icon: LayoutDashboardIcon},
        {name: "Add Shows", path: '/admin/add-shows', icon: PlusSquareIcon},
        {name: "List Shows", path: '/admin/list-shows', icon: ListIcon}
    ]

    return (
    <div>
        <img src={user.imageUrl}/>
        <p>{user.firstName} {user.lastName}</p>
        <div>
            {adminNavlinks.map((link,index)=> (
                <NavLink key={index} to={link.path}/>
            ))}
        </div>
    </div>
  )
}
