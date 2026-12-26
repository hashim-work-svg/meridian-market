'use client'
import Link from "next/link"

const StoreNavbar = () => {
    return (
        <div className="flex items-center justify-between px-12 py-3 border-b border-slate-200 transition-all">
            <Link href="/" className="relative text-3xl font-semibold tracking-tight text-slate-900">
                <span className="text-teal-600">meridian</span><span className="text-teal-600 text-4xl leading-0">.</span>
                <span className="absolute text-[10px] uppercase tracking-wider font-semibold -top-1 -right-14 px-2.5 py-0.5 rounded-full text-white bg-teal-600">
                    Vendor
                </span>
            </Link>
            <div className="flex items-center gap-4 text-sm text-slate-600">
                <Link href="/" className="hover:text-teal-700 transition">Storefront</Link>
                <span className="text-slate-300">|</span>
                <p className="font-medium text-slate-800">Meridian Studio</p>
            </div>
        </div>
    )
}

export default StoreNavbar
