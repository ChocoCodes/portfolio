'use client';

import type { IconType } from 'react-icons';
import Link from 'next/link';
import { SOCIALS } from '@/utils/contents';

interface SocialIconProps {
    name: string;
    link: string;
    icon: IconType;
    borderedIcons?: boolean;
    extendedClass: string;
    iconSize: string;
    contact?: string
}

interface SocialLinksProps {
    borderedIcons?: boolean;
}

export const SocialIcon = ({ name, link, contact, icon: Icon, borderedIcons, extendedClass, iconSize }: SocialIconProps) => {
    return (
        <Link 
            href={ link } 
            target={ name !== 'Email' ? "_blank" : '_self' } 
            aria-label={ name }
            className={`${ borderedIcons ? 'border border-transparent group hover:text-accent hover:scale-105 rounded-md px-2 hover:border-accent transition-transform duration-300 ease-out' : '' } ${ extendedClass } flex items-center gap-2`}
            rel="noopener noreferrer"
        >
            <Icon className={`${ iconSize } text-center shrink-0`} />
            {(borderedIcons && contact && (
                <p className="text-default/95 group-hover:text-accent font-medium">{ contact }</p>
            ))}
        </Link>
    )
}

export const SocialLinks = ({ borderedIcons = true }: SocialLinksProps) => {
    return (
        <div className={`flex items-center ${borderedIcons ? 'gap-2 md:gap-3' : 'gap-1'}`}>
            {SOCIALS.filter(social => social.name !== 'Discord').map((social, i) => (
                <SocialIcon 
                    key={ i } 
                    { ...social }
                    borderedIcons={ borderedIcons } 
                    extendedClass={
                        borderedIcons
                            ? 'min-w-5 h-5 md:min-w-10 md:h-10'
                            : 'size-11 justify-center rounded-md hover:text-accent'
                    }
                    iconSize="size-5 md:size-6"
                />
            ))}
        </div>
    )
}
