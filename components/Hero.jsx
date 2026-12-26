'use client'
import { assets } from '@/assets/assets'
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import CategoriesMarquee from './CategoriesMarquee'

const Hero = () => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    return (
        <div className='mx-6'>
            <div className='flex max-xl:flex-col gap-8 max-w-7xl mx-auto my-8'>
                <div className='relative flex-1 flex flex-col bg-gradient-to-br from-teal-100 via-emerald-100 to-teal-200 rounded-3xl xl:min-h-100 group overflow-hidden'>
                    <div className='p-6 sm:p-14 relative z-10'>
                        <Link href='/shop' className='inline-flex items-center gap-3 bg-white/75 backdrop-blur text-teal-800 pr-4 p-1 rounded-full text-xs sm:text-sm font-medium'>
                            <span className='bg-teal-700 px-3 py-1 max-sm:ml-1 rounded-full text-white text-xs'>NEW</span> Free Express Shipping on Orders Above $50 <ChevronRightIcon className='group-hover:ml-1.5 transition-all' size={16} />
                        </Link>
                        <h1 className='text-3xl sm:text-5xl leading-[1.15] my-4 font-semibold bg-gradient-to-r from-slate-900 to-teal-700 bg-clip-text text-transparent max-w-xs sm:max-w-md'>
                            Curated tech & design. Built for everyday craft.
                        </h1>
                        <div className='text-slate-800 text-sm font-medium mt-4 sm:mt-7'>
                            <p className='text-slate-600'>Verified hardware from</p>
                            <p className='text-3xl font-semibold text-slate-900'>{currency}29.00</p>
                        </div>
                        <Link href='/shop' className='inline-block bg-slate-900 text-white text-sm font-medium py-3 px-8 sm:py-4 sm:px-10 mt-5 sm:mt-8 rounded-lg hover:bg-teal-800 hover:scale-102 active:scale-95 transition'>
                            EXPLORE CATALOG
                        </Link>
                    </div>
                    <Image className='sm:absolute bottom-0 right-0 md:right-8 w-full sm:max-w-sm pointer-events-none' src={assets.hero_model_img} alt="Meridian Market featured audio hardware" />
                </div>
                <div className='flex flex-col md:flex-row xl:flex-col gap-5 w-full xl:max-w-sm text-sm text-slate-700'>
                    <Link href='/shop' className='flex-1 flex items-center justify-between w-full bg-amber-100 hover:bg-amber-200/80 transition rounded-3xl p-6 px-8 group'>
                        <div>
                            <p className='text-3xl font-semibold bg-gradient-to-r from-slate-900 to-amber-700 bg-clip-text text-transparent max-w-44'>Editor&apos;s Picks</p>
                            <p className='flex items-center gap-1 mt-4 font-medium'>Browse now <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
                        </div>
                        <Image className='w-35' src={assets.hero_product_img1} alt="Featured wireless earbuds" />
                    </Link>
                    <Link href='/shop' className='flex-1 flex items-center justify-between w-full bg-sky-100 hover:bg-sky-200/80 transition rounded-3xl p-6 px-8 group'>
                        <div>
                            <p className='text-3xl font-semibold bg-gradient-to-r from-slate-900 to-sky-700 bg-clip-text text-transparent max-w-44'>20% Launch Sale</p>
                            <p className='flex items-center gap-1 mt-4 font-medium'>Claim deals <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
                        </div>
                        <Image className='w-35' src={assets.hero_product_img2} alt="Featured smartwatch" />
                    </Link>
                </div>
            </div>
            <CategoriesMarquee />
        </div>
    )
}

export default Hero
