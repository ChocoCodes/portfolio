import { IoMail } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { BiLogoFirebase } from "react-icons/bi";
import { 
    Project, 
    Feature, 
    TechStack, 
    Certificate
} from './types';
import { 
    SiDiscord,
    SiReact, 
    SiNextdotjs, 
    SiJavascript, 
    SiTypescript, 
    SiHtml5, 
    SiTailwindcss,
    SiMysql,
    SiSupabase,
    SiPython,
    SiArduino,
    SiPhp,
    SiLaravel
} from "react-icons/si";

export const NAV_ITEMS = [
    { title: 'home', link: '/' },
    { title: 'about', link: '/about' },
    { title: 'projects', link: '/projects' },
    { title: 'contact', link: '/contact' }
];

export const TECH_STACK: TechStack[] = [
    { icon: SiReact, name: 'React', type: "framework" },
    { icon: SiNextdotjs, name: 'Next.js', type: "framework" },
    { icon: SiTypescript, name: 'TypeScript', type: "language" },
    { icon: SiJavascript, name: 'JavaScript', type: "language" },
    { icon: SiHtml5, name: 'HTML5', type: "language" },
    { icon: SiTailwindcss, name: 'Tailwind', type: "framework" },
    { icon: SiMysql, name: 'MySQL', type: "database" },
    { icon: SiSupabase, name: 'Supabase', type: "tool" },
    { icon: BiLogoFirebase, name: 'Firebase', type: "database" },
    { icon: SiPython, name: 'Python', type: "language" },
    { icon: SiArduino, name: 'Arduino', type: "tool" },
    { icon: SiPhp, name: 'PHP', type: "language" },
    { icon: SiLaravel, name: 'Laravel', type: "framework" },

]

export const SOCIALS = [
    { name: 'Email', link: 'mailto:johnrlnd1704@gmail.com?subject=Inquiry%20From%20Porfolio', icon: IoMail, contact: 'johnrlnd1704@gmail.com' },
    { name: 'Github', link: 'https://github.com/ChocoCodes', icon: IoLogoGithub, contact: 'ChocoCodes' },
    { name: 'LinkedIn', link: 'https://www.linkedin.com/in/johnrlnd', icon: FaLinkedinIn, contact: 'John Roland Octavio' },
    { name: 'Discord', link: 'https://discord.com/users/335627275821252608', icon: SiDiscord, contact: 'ambasingh404' }
];

export const PROJECTS: Project[] = [
    { 
        name: 'eSkolar', 
        description: 'Proof-of-Concept Centralized Scholarship Management Platform.', 
        githubLink: 'https://github.com/ChocoCodes/eskolar', 
        demoLink: 'https://drive.google.com/file/d/1QrwFCAgyd5lCa1kblCC9X1f-2Bm_GMco/view?usp=sharing', 
        isFeatured: true,
        competition: 'NextGenPH',
        imgPath: '/img/projects/eSkolar-login.png',
        tags: [
            ...TECH_STACK.filter(t => (
                ['Next.js', 'TypeScript', 'Supabase'].includes(t.name)
            )),
            "RAG",
            "AI",
        ]
    },
    { 
        name: 'Kinot', 
        description: 'Expense Tracking System for Harvard: CS50x.', 
        githubLink: 'https://github.com/ChocoCodes/kinot', 
        demoLink: 'https://www.youtube.com/watch?v=rR93CpdobmA',
        imgPath: '/img/projects/kinot.png',
        tags: [
            ...TECH_STACK.filter(t => (
                ['React', 'TypeScript', 'Python'].includes(t.name)
            )),
            "Flask",
        ] 
    },
    { 
        name: 'Bantala', 
        description: 'Community-Powered Web Application with RAG.',
        githubLink: 'https://github.com/ChocoCodes/solcha-bb', 
        demoLink: 'https://www.youtube.com/watch?v=EcPemPmNJa8',
        isFeatured: true,
        competition: 'Google APAC Solution Challenge 2025',
        imgPath: '/img/projects/bantala.png',
        tags: TECH_STACK.filter(t => (
            ['Next.js', 'Firebase', 'TypeScript', 'Python'].includes(t.name)
        ))
    },
    { 
        name: 'RVS Dental', 
        description: 'Patient Records and Appointments Management System.',
        githubLink: 'https://github.com/ChocoCodes/rvs-dental', 
        demoLink: 'https://drive.google.com/file/d/1Lb4phBVMrkMTJINqEg1nGVSGsVpiLCPc/view?usp=sharing',
        competition: 'Google APAC Solution Challenge 2025',
        imgPath: '/img/projects/rvs-dental.png',
        isFeatured: true,
        tags: TECH_STACK.filter(t => (
            ['Laravel', 'TailwindCSS', 'MySQL'].includes(t.name)
        ))
    },
    { 
        name: 'Nixar POS', 
        description: 'Point of Sale (POS) system for Nixar Auto Glass & Car Tint.', 
        githubLink: 'https://github.com/ChocoCodes/nixar-pos', 
        demoLink: 'https://drive.google.com/file/d/1WrP2BQSUlMnlElFJBkaaJfB0jaCJPhhL/view?usp=sharing', 
        imgPath: '/img/projects/nixar-pos.png',
        tags: TECH_STACK.filter(t => (
            ['PHP', 'MySQL', 'JavaScript'].includes(t.name)
        ))
    },
    { 
        name: 'MatrixLab', 
        description: 'Simple Matrix Arithmetic calculator.', 
        githubLink: 'https://github.com/ChocoCodes/matrix-lab',
        demoLink: 'https://matrix-lab-sigma.vercel.app/',
        imgPath: '/img/projects/matrixlab.png',
        tags: [
            ...TECH_STACK.filter(t => (
                ['HTML5', 'JavaScript'].includes(t.name)
            )),
            "CSS"
        ], 
    },
    { 
        name: 'Smart Irrigation System', 
        description: 'Smartphone-Controlled Irrigation System using HC05 bluetooth module.', 
        githubLink: 'https://github.com/ChocoCodes/automated-irrigation-system',
        imgPath: '/img/projects/smartphone.png',
        tags: [
            TECH_STACK.find(t => t.name === 'Arduino')!,
            "MIT App Inventor",
            "IoT"
        ] 
    },
    {
        name: 'Scientia Aeternum',
        description: 'Curated reflections and key takeaways from the STS course.',
        githubLink: 'https://github.com/ChocoCodes/scientia-aeternum',
        demoLink: 'https://scientia-aeternum.vercel.app',
        imgPath: '/img/projects/aeternum.png',
        tags: [
            ...TECH_STACK.filter(t => (
                ['React', 'TypeScript'].includes(t.name)
            )),
            "CSS",
        ]
    } 
];

export const FEATURED_PROJECTS = PROJECTS.filter(project => project.isFeatured).slice(0, 3);

export const FEATURES: Feature[] = [
    { 
        achievement: 'National Finalist', 
        competition: 'NextGenPH', 
        organizer: 'Development Academy of the Philippines', 
        featureLink: 'https://youtu.be/5QVBBuQlCVs',
        title: 'eSkolar: AI-Powered Centralized Scholarship Management Platform',
    },
    { 
        achievement: 'Participant', 
        competition: 'Google APAC Solution Challenge 2025', 
        organizer: 'Hack2Skill',
        featureLink: 'https://www.youtube.com/watch?v=EcPemPmNJa8',
        title: 'Bantala: Community-Powered Disaster Web Application'
    }
]

export const CERTS: Certificate[] = [
    { 
        title: 'Harvard CS50x: Introduction to CS', 
        path: '/img/certificates/cs50x-2025.png', 
        id: 'b2d6aa5d-aed9-4535-8b9a-ef829c201d66',
        obtainedOn: 'November 26, 2025'
    },
    { 
        title: 'APAC Solution Challenge 2025', 
        path: '/img/certificates/solcha.png', 
        id: '2025H2S03ASC-P00083',
        obtainedOn: 'July 10, 2025'
    },
    { 
        title: 'Python Data Associate', 
        path: '/img/certificates/python-data-associate.png',
        obtainedOn: 'September 20, 2024' 
    },
    { 
        title: 'SQL Associate', 
        path: '/img/certificates/sql-associate.png',
        obtainedOn: 'December 27, 2024' 
    },
    { 
        title: 'Scrimba: Advanced JavaScript', 
        path: '/img/certificates/advanced-js.png',
        obtainedOn: 'January 27, 2025'        
    },
    { 
        title: 'Scrimba: Tailwind CSS', 
        path: '/img/certificates/tailwind.png',
        obtainedOn: 'January 18, 2025'  
    },
    { 
        title: 'Scrimba: TypeScript', 
        path: '/img/certificates/typescript.png',
        obtainedOn: 'January 3, 2025'  
    },
]

export const PROFESSIONAL_DETAILS = [
    { domain: 'experience', title: 'Chief Technology Officer', name: 'Byte Me! (eSkolar)', duration: 'Oct 2025 - Nov 2025' },
    { domain: 'experience', title: 'Chief Technology Officer', name: 'Google Developer Groups on Campus - USLS', duration: 'Oct 2024 - May 2026' },
    { domain: 'experience', title: 'Web Development Lead', name: 'Google Developer Groups on Campus - USLS', duration: 'Aug 2024 - Oct 2024' },
    { domain: 'education', title: 'University of St. La Salle - Bacolod', name: 'Bachelor of Science in Computer Science Major in Game Development', duration: 'Aug 2023 - Jun 2027' },
    { domain: 'education', title: 'University of Negros Occidental-Recoletos', name: 'STEM - Engineering and Information Technology', duration: 'June 2021 - May 2023' },
]
