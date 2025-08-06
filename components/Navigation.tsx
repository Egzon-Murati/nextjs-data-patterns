'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Database, RefreshCw, Home, Loader } from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Data Fetching', href: '/fetching', icon: Database },
  { name: 'Data Updating', href: '/updating', icon: RefreshCw },
  { name: 'Loading States', href: '/loading', icon: Loader },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className='bg-white shadow-sm border-b'>
      <div className='container mx-auto px-4'>
        <div className='flex justify-between items-center h-16'>
          <div className='flex items-center space-x-2'>
            <Database className='h-8 w-8 text-blue-600' />
            <span className='text-xl font-bold text-gray-900'>Next.js Data Showcase</span>
          </div>

          <div className='flex space-x-1'>
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${
                      isActive
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className='h-4 w-4' />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
