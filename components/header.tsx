'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import Link from 'next/link';
import { FiMessageSquare, FiMenu } from 'react-icons/fi';
import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/utils/contents';
import { 
    navVariants, 
    linkVariants, 
    containerVariants 
} from '@/utils/motion-variants';

interface NavBarProps {
    navClass?: string;
    listClass: string;
    initial?: string | boolean;
    animate?: string | boolean;
    onNavigate?: () => void;
}

const ChatPanel = dynamic(
    () => import('@/components/chat/chat-panel')
          .then(mod => mod.ChatPanel),
    {
        ssr: false,
        loading: () => null
    }
)

const NavBar = ({ 
    navClass = '', 
    listClass, 
    initial = false, 
    animate = false,
    onNavigate
}: NavBarProps) => { 
    const currentPath = usePathname();
    return (
        <nav className={ navClass }>
            <motion.ul 
                className={ listClass }
                variants={ navVariants }
                initial={ initial }
                animate={ animate }
            >
                {NAV_ITEMS.map(nav => (
                    <motion.li 
                        key={ nav.title } 
                        variants={ linkVariants }
                        className={`${ currentPath === nav.link ? 'text-accent' : '' } px-2 md:px-1`}
                        whileHover={ currentPath !== nav.link ? { y: -5 } : {}}
                    >
                        <Link 
                            href={ nav.link }
                            onClick={ onNavigate }
                            aria-current={currentPath === nav.link ? 'page': undefined}
                            className='block py-2.5 md:py-0'
                        >
                            { nav.title }
                        </Link>
                    </motion.li>
                ))}
            </motion.ul>
        </nav>
    )
}

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [hasOpenedChat, setHasOpenedChat] = useState(false);

    const openChat = () => {
        setHasOpenedChat(true);
        setIsChatOpen(true);
    }

    return (
        <header 
            className="flex flex-col md:flex-row w-full text-default font-sora py-3"
        >
            <motion.div 
                className="flex w-full items-center justify-between py-3 md:grid md:grid-cols-[1fr_auto_1fr] md:py-4" 
                variants={ containerVariants }
                initial="closed"
                animate="open"
            >
                {/* Home Navigation */}
                <Link href="/" className="justify-self-start text-lg">
                    johnrlnd
                </Link>
                {/* PC Navbar */}
                <NavBar 
                    navClass='hidden md:block' 
                    listClass='flex items-center text-center gap-6' 
                    initial="closed" 
                    animate="open"
                />
                {/* Mobile Hamburger Menu */}
                <div className="flex items-center gap-2 md:justify-self-end">
                    <button 
                        type="button"
                        aria-expanded={isChatOpen}
                        onClick={openChat}
                        className='inline-flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs text-white hover:bg-accent-dark sm:text-sm hover:cursor-pointer'
                    >
                        <FiMessageSquare aria-hidden="true" />
                        <span>ask my assistant</span>
                    </button>
                    <button 
                        type="button" 
                        className='p-2 md:hidden' 
                        aria-label="Toggle Navigation"
                        aria-expanded={isMenuOpen}
                        aria-controls='mobile-navigation'
                        onClick={() => setIsMenuOpen(open => !open)}
                    >
                        <FiMenu aria-hidden="true" />
                    </button>
                </div>
            </motion.div>
            {/* Mobile NavBar */}
            <div id="mobile-navigation" hidden={!isMenuOpen} className='md:hidden'>
                <NavBar 
                    navClass='border-b border-default/15' 
                    listClass='flex flex-col gap-1 text-sm text-center'
                    initial="closed" 
                    animate={isMenuOpen ? "open" : "closed"}
                    onNavigate={() => setIsMenuOpen(false)}
                />
            </div>
           {hasOpenedChat && (
                <ChatPanel open={isChatOpen} onClose={() => setIsChatOpen(false)} />
           )}
        </header>
    );
}