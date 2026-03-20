import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <div>
            <nav className="bg-gray-800 px-8 py-4 flex items-center justify-between">
                <Link href="/" className="text-white text-xl font-bold">
                    CryptoMarket
                </Link>
            </nav>
        </div>
    )
}

export default Navbar