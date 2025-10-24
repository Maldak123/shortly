import { Menu } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
    <div>
        <header className='flex justify-between items-center w-full px-8 py-8'>
            <div>
                <img src="/images/logo.svg" alt="Shortly Logo" />
            </div>

            <div>
              <Menu size={32} color='hsl(257, 7%, 63%)' />
            </div>
        </header>
    </div>
  )
}

export default Header