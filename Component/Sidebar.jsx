import React from 'react'
import Link from "next/link";

const Sidebar = () => {
  return (
    <nav className='bg-blue-600 text-white p-4 shadow-lg'>
      <h1 className='text-xl font-bold mb-4'>Result Management</h1>
      <ul className='space-y-2'>
        <li>
          <Link href="/dashboard" className='block py-2 px-3 rounded hover:bg-blue-700 transition-colors'>
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/students" className='block py-2 px-3 rounded hover:bg-blue-700 transition-colors'>
            Students
          </Link>
        </li>
        <li>
          <Link href="/reports" className='block py-2 px-3 rounded hover:bg-blue-700 transition-colors'>
            Reports
          </Link>
        </li>
        <li>
          <Link href="/settings" className='block py-2 px-3 rounded hover:bg-blue-700 transition-colors'>
            Settings
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Sidebar
