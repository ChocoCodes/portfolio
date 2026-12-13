import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { StaggerWrapper } from '../stagger-wrapper';

export const AboutPreview = () => {
    return (
        <section 
            aria-labelledby="about-preview-heading"
            className="space-y-6 py-8 md:py-12"
        >
            <StaggerWrapper delay={0.1}>
                <h2 
                    id="about-preview-heading" 
                    className="font-sora text-3xl text-default md:text-5xl"
                >
                    a snippet of <span className="text-accent">me.</span>
                </h2>
            </StaggerWrapper>
            <StaggerWrapper delay={0.25} className="grid items-start gap-5 md:grid-cols-[1fr_3fr] md:gap-6">
                <div className="grid aspect-square w-full place-items-center bg-secondary/15 text-center font-sora text-sm text-default">
                    LEGO brick container
                </div>
                <div className="space-y-4">
                    <p className="font-manrope text-lg text-secondary md:text-4xl">
                        Much like building LEGO, I enjoy breaking complex problems
                        into smaller, simpler pieces and putting them together to
                        create something meaningful. My approach to programming
                        is rooted in simplicity, practicality, and algorithmic
                        thinking.
                    </p>
                    <Link 
                        href='/about'
                        aria-label="More about me"
                        className='inline-flex items-center text-2xl gap-1 font-sora leading-none text-accent hover:underline'
                    >
                        more <FiArrowUpRight aria-hidden='true' />
                    </Link>
                </div>
            </StaggerWrapper>
        </section>
    )
}