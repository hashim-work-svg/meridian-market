'use client'
import { Search, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";

const Navbar = () => {

    const router = useRouter();

    const [search, setSearch] = useState('')
    const cartCount = useSelector(state => state.cart.total)

    const handleSearch = (e) => {
        e.preventDefault()
        router.push(`/shop?search=${search}`)
    }

    return (
        <nav className="relative bg-white">
            <div className="mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-4 transition-all">

                    <Link href="/" className="relative text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                        <span className="text-teal-600">meridian</span><span className="text-teal-600 text-5xl leading-0">.</span>
                        <span className="absolute text-[10px] uppercase tracking-wider font-semibold -top-1 -right-14 px-2.5 py-0.5 rounded-full text-white bg-teal-600">
                            market
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden sm:flex items-center gap-4 lg:gap-7 text-slate-600 text-sm font-medium">
                        <Link href="/" className="hover:text-teal-700 transition">Home</Link>
                        <Link href="/shop" className="hover:text-teal-700 transition">Shop</Link>
                        <Link href="/store" className="hover:text-teal-700 transition">Vendor Hub</Link>
                        <Link href="/admin" className="hover:text-teal-700 transition">Admin</Link>

                        <form onSubmit={handleSearch} className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100 px-4 py-2.5 rounded-full">
                            <Search size={17} className="text-slate-500" />
                            <input className="w-full bg-transparent outline-none placeholder-slate-500 font-normal" type="text" placeholder="Search audio, wearables, gear..." value={search} onChange={(e) => setSearch(e.target.value)} required />
                        </form>

                        <Link href="/cart" className="relative flex items-center gap-2 text-slate-700 hover:text-teal-700 transition">
                            <ShoppingCart size={18} />
                            Cart
                            <span className="absolute -top-1.5 left-3 text-[9px] flex items-center justify-center text-white bg-teal-600 size-4 rounded-full">{cartCount}</span>
                        </Link>

                        <Link href="/create-store" className="px-6 py-2 bg-slate-900 hover:bg-teal-700 transition text-white rounded-full">
                            Sell on Meridian
                        </Link>

                    </div>

                    {/* Mobile Button */}
                    <div className="sm:hidden">
                        <Link href="/shop" className="px-6 py-1.5 bg-slate-900 hover:bg-teal-700 text-sm transition text-white rounded-full">
                            Shop
                        </Link>
                    </div>
                </div>
            </div>
            <hr className="border-slate-200" />
        </nav>
    )
}

export default Navbar
