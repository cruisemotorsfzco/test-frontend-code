"use client";
import Link from 'next/link';
import { useState } from 'react';


export default function Header() {
  const [userId, setUserId] = useState('');

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between">
        <div className="text-xl font-bold text-blue-600">Cruise Motors</div>
        <input id="menu-toggle" type="checkbox" className="hidden peer" />
        <label
          htmlFor="menu-toggle"
          className="cursor-pointer md:hidden block"
        >
          <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
        <div className="w-full md:flex md:items-center md:w-auto hidden peer-checked:block md:peer-checked:flex">
          <ul className="flex flex-col md:flex-row gap-4 md:gap-8 mt-4 md:mt-0">
            <li>
              <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/pages/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">About</Link>
            </li>
            <li>
              <Link href="/pages/users" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Users</Link>
            </li>
            <li>
              <Link href="/pages/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contact</Link>
            </li>
            <li className="flex items-center gap-2">
              <input
                type="text"
                placeholder="User ID"
                value={userId}
                onChange={e => setUserId(e.target.value)}
                className="border rounded px-2 py-1 text-sm w-20 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <Link
                href={userId ? `/pages/users/${userId}` : '#'}
                className={`text-gray-700 hover:text-blue-600 font-medium transition-colors px-2 py-1 rounded ${userId ? 'bg-blue-50 hover:bg-blue-100' : 'bg-gray-100 cursor-not-allowed pointer-events-none'}`}
                aria-disabled={!userId}
              >
                Go
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}