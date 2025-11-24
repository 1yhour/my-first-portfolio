import React from 'react'
import { navLinks } from '../constants'
import { Button } from '@headlessui/react'
const NavBar = () => {
  return (
    <header>
      <nav className='flex justify-between items-center bg-gray-900 px-5 py-3 text-white'>
        <div>
          <img src="" alt="" />
          <h1>Seng Lyhour</h1>
        </div>
        <ul className='flex gap-5'>
          {navLinks.map((link)=> (
            <li key={link.label}>
              <a href={link.label}>{link.label}</a>
            </li>
          ))}
        </ul>
        <Button className="bg-amber-500 rounded-lg px-2">Contact</Button>
      </nav>
    </header>
  )
}

export default NavBar