'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { StaggerWrapper } from '../stagger-wrapper';
// import { BrickScene } from '../3d/brick-scene';

const BrickScene = dynamic(
    () => import('../3d/brick-scene').then(mod => mod.BrickScene),
    {
        ssr: false,
        loading: () => null,
    }
);

export const Hero = () => {
    return (
        <StaggerWrapper 
            delay={ 0.2 }
            className="flex w-full flex-col gap-8 py-6 font-sora md:gap-12"
        >
            <div className="grid items-center gap-6 md:grid-cols-[3fr_2fr] md:gap-10">
                {/* Hero Text */}
                <div className="space-y-4">
                    <p className="flex items-center gap-2 text-lg text-accent">
                        <FiMapPin aria-hidden='true' />
                        based in bacolod, philippines
                    </p>
                    <p className="max-w-[15ch] text-3xl leading-tight text-default sm:text-4xl lg:text-6xl">
                        i build clean, practical, and effective solutions.
                    </p>
                    <p className="max-w-[38ch] font-sora text-sm italic text-secondary md:text-lg">
                        former chief technology officer and web development lead @ google developer groups on campus - usls
                    </p>
                </div>
                {/* LEGO Brick Render */}
                <div className="aspect-10/9 w-full">
                    <BrickScene />
                </div>
            </div>
            {/* Quick Links */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="text-5xl font-semibold leading-none text-default sm:text-6xl lg:text-8xl">
                    john roland
                    <span className="block text-accent">octavio</span>
                </h1>
                <div className="flex flex-wrap gap-x-5 gap-y-2 sm:flex-col text-3xl sm:items-end">
                    <Link href='/projects' className='group inline-flex items-center gap-2 hover:text-accent'>
                        my works <FiArrowUpRight aria-hidden='true' className='className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5' />
                    </Link>
                    <a 
                        href="https://drive.google.com/file/d/12EbIlUpfu2aTAmbET2aNv7Bkwe7JloAr/view?usp=sharing"
                        target='_blank'
                        rel='noopener noreferrer'
                        className='group inline-flex items-center gap-2 hover:text-accent'
                    >
                        resume <FiArrowUpRight aria-hidden='true' className='className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5' />
                    </a>
                </div>
            </div>
        </StaggerWrapper>
    )
}