import { IoMail } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { BiLogoFirebase } from "react-icons/bi";
import { 
    Project, 
    Feature, 
    TechStack, 
    Certificate,
    BackgroundInfo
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
    SiLaravel,
    SiGooglecloud,
    SiNumpy,
    SiTensorflow,
    SiVercel,
    SiOnnx,
    SiGooglegemini,
    SiKeras,
    SiFastapi,
    SiPostgresql,
    SiGit,
    SiFlask 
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
    { icon: SiFlask, name: 'Flask', type: "framework" },
    { icon: SiTailwindcss, name: 'Tailwind CSS', type: "framework" },
    { icon: SiFastapi, name: 'FastAPI', type: "framework" },
    { icon: SiMysql, name: 'MySQL', type: "database" },
    { icon: SiPostgresql, name: 'PosgreSQL', type: "database" },
    { icon: SiSupabase, name: 'Supabase', type: "tool" },
    { icon: BiLogoFirebase, name: 'Firebase', type: "database" },
    { icon: SiPython, name: 'Python', type: "language" },
    { icon: SiArduino, name: 'Arduino', type: "tool" },
    { icon: SiPhp, name: 'PHP', type: "language" },
    { icon: SiLaravel, name: 'Laravel', type: "framework" },
    { icon: SiGooglecloud, name: 'Google Cloud Platform', type: 'tool' },
    { icon: SiGit, name: 'Git', type: 'tool' },
    { icon: SiNumpy, name: 'Numpy', type: 'ai & data science' },
    { icon: SiTensorflow, name: 'Tensorflow', type: 'ai & data science' },
    { icon: SiKeras, name: 'Keras', type: 'ai & data science' },
    { icon: SiVercel, name: 'Vercel', type: 'tool' },
    { icon: SiOnnx, name: 'ONNX Runtime', type: 'ai & data science' },
    { icon: SiGooglegemini, name: 'Gemini AI', type: 'ai & data science' },
]

export const SOCIALS = [
    { name: 'Email', link: 'mailto:johnrlnd1704@gmail.com?subject=Inquiry%20From%20Porfolio', icon: IoMail, contact: 'johnrlnd1704@gmail.com' },
    { name: 'Github', link: 'https://github.com/ChocoCodes', icon: IoLogoGithub, contact: 'ChocoCodes' },
    { name: 'LinkedIn', link: 'https://www.linkedin.com/in/johnrlnd', icon: FaLinkedinIn, contact: 'John Roland Octavio' },
    { name: 'Discord', link: 'https://discord.com/users/335627275821252608', icon: SiDiscord, contact: 'ambasingh404' }
];

export const PROJECTS: Project[] = [
    { 
        name: 'Dermasight', 
        description: 'A Web-based Skin Lesion Analysis Platform that uses CNN for skin lesion segmentation and classification and LLM for plain language explanation.', 
        category: 'applied computer vision',
        githubLink: 'https://github.com/ChocoCodes/dermasight-frontend',
        demoLink: 'https://dermasight.xyz',
        isFeatured: true,
        imgPath: '/img/projects/dermasight.png',
        tags: [
            ...TECH_STACK.filter(t => (
                ['Next.js', 'Google Cloud Platform', 'Gemini AI', 'FastAPI', 'ONNX Runtime', 'Vercel'].includes(t.name)
            ))
        ] 
    },
    { 
        name: 'eSkolar', 
        description: 'Proof-of-Concept Centralized Scholarship Management Platform.', 
        category: 'scholarship matching platform',
        githubLink: 'https://github.com/ChocoCodes/eskolar', 
        demoLink: 'https://drive.google.com/file/d/1QrwFCAgyd5lCa1kblCC9X1f-2Bm_GMco/view?usp=sharing', 
        isFeatured: true,
        competition: 'NextGenPH',
        imgPath: '/img/projects/eSkolar.png',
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
        description: 'A personal finance management application for tracking income, expenses, transactions, and savings goals.', 
        category: 'web application',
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
        category: 'volcanic preparedness platform',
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
        description: 'A dental clinic management system built for a local clinic in Bacolod City to organize patient records and schedule appointments.',
        category: 'web application',
        githubLink: 'https://github.com/ChocoCodes/rvs-dental', 
        demoLink: 'https://drive.google.com/file/d/1Lb4phBVMrkMTJINqEg1nGVSGsVpiLCPc/view?usp=sharing',
        competition: 'Google APAC Solution Challenge 2025',
        imgPath: '/img/projects/rvs.png',
        tags: TECH_STACK.filter(t => (
            ['Laravel', 'Tailwind CSS', 'MySQL'].includes(t.name)
        ))
    },
    { 
        name: 'Nixar POS', 
        description: 'A point-of-sale system built for an automotive glass and tint shop in Bacolod City to manage sales, inventory, suppliers, and reporting.', 
        category: 'web application',
        githubLink: 'https://github.com/ChocoCodes/nixar-pos', 
        demoLink: 'https://drive.google.com/file/d/1WrP2BQSUlMnlElFJBkaaJfB0jaCJPhhL/view?usp=sharing', 
        imgPath: '/img/projects/nixar-pos.png',
        tags: TECH_STACK.filter(t => (
            ['PHP', 'MySQL', 'JavaScript'].includes(t.name)
        ))
    },
    { 
        name: 'MatrixLab', 
        description: 'A web-based calculator for performing basic matrix arithmetic operations.', 
        category: 'website',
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
        name: 'Scientia Aeternum',
        description: 'An educational web page showcasing reflections and learning insights from the Science, Technology, and Society course. ',
        category: 'webpage',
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
        title: 'Test of Practical Competency in IT - Level 3', 
        path: '/img/certificates/topcit.png', 
        id: 'TL2603000386',
        obtainedOn: 'Sep 2026'
    },
    { 
        title: 'Harvard CS50x: Introduction to CS', 
        path: '/img/certificates/cs50x-2025.png', 
        id: 'b2d6aa5d-aed9-4535-8b9a-ef829c201d66',
        obtainedOn: 'Nov 2025'
    },
    { 
        title: 'APAC Solution Challenge 2025', 
        path: '/img/certificates/solcha.png', 
        id: '2025H2S03ASC-P00083',
        obtainedOn: 'Jul 2025'
    },
    { 
        title: 'Python Data Associate', 
        path: '/img/certificates/python-data-associate.png',
        obtainedOn: 'Sep 2024' 
    },
    { 
        title: 'SQL Associate', 
        path: '/img/certificates/sql-associate.png',
        obtainedOn: 'Dec 2024' 
    },
    { 
        title: 'Scrimba: Advanced JavaScript', 
        path: '/img/certificates/advanced-js.png',
        obtainedOn: 'Jan 2025'        
    },
    { 
        title: 'Scrimba: Tailwind CSS', 
        path: '/img/certificates/tailwind.png',
        obtainedOn: 'Jan 2025'  
    },
    { 
        title: 'Scrimba: TypeScript', 
        path: '/img/certificates/typescript.png',
        obtainedOn: 'Jan 2025'  
    },
]

export const PROFESSIONAL_DETAILS: BackgroundInfo[] = [
    {
        domain: 'experience',
        organization: 'University of St. La Salle',
        location: 'Bacolod City, Philippines',
        logoUrl: '/img/organizations/usls.jpg',
        positions: [
            {
                title: 'Student Researcher – Computer Vision & Edge AI',
                startDate: '2026-01',
                endDate: '2026-09',
                contributions: [
                    'Conducted comparative evaluations of ArcFace, FaceNet, and SFace through independence testing, selecting SFace for the LS-Face hybrid facial recognition cascade.',
                    'Integrated, deployed, and benchmarked LS-Face on Raspberry Pi 5, achieving 134.85 ms mean latency and 6.95 FPS.',
                    'First-authored and presented Smart Gate: An Edge-Based Facial Recognition System Using LS-Face at IW-FCV 2026 in Tokushima, Japan, demonstrating a 15.48% reduction in recognition-stage latency while maintaining 88.36% accuracy.'
                ]
            }
        ]
    },
    {
        domain: 'experience',
        organization: 'Green Module Systems',
        location: 'Bacolod City, Philippines',
        logoUrl: '/img/organizations/gms.jpg',
        positions: [
            {
                title: 'Web Developer Intern',
                startDate: '2026-05',
                endDate: '2026-06',
                contributions: [
                    'Developed 7 of 9 core modules for a Barangay Management Information System using React, Inertia.js, Laravel, MySQL, and TypeScript.',
                    'Implemented Excel exports and audit logging to improve reporting, traceability, and administrative accountability.',
                    'Participated in code reviews and contributed to technical documentation under the guidance of senior developers.'
                ]
            }
        ]
    },
    {
        domain: 'experience',
        organization: 'ByteMe!',
        location: 'Bacolod City, Philippines',
        logoUrl: '/img/organizations/byteme.jpg',
        positions: [
            {
                title: 'Chief Technology Officer – Student Startup',
                startDate: '2025-11',
                endDate: '2026-05',
                contributions: [
                    'Led the technical direction of eSkolar, an AI-powered platform centralizing scholarship discovery, applications, and management.',
                    'Designed and developed technical solutions for AI-assisted scholarship matching, applicant screening, and application tracking.',
                    'Achieved National Finalist recognition at NextGenPH (top 10 of 400+ entries) and Wildcard Finalist recognition at Disruptor X 2026 (top 10 of 300+ entries).'
                ]
            }
        ]
    },
    {
        domain: 'experience',
        organization: 'Google Developer Groups on Campus – USLS',
        location: 'Bacolod City, Philippines',
        logoUrl: '/img/organizations/gdgusls.jpg',
        positions: [
            {
                title: 'Chief Technology Officer',
                startDate: '2024-10',
                endDate: '2026-05',
                contributions: [
                    'Led the technology department, coordinating work across 50+ student officers and overseeing four departmental projects.',
                    'Spearheaded the organization of the Build with AI workshop in partnership with Algorithmics, enabling 30+ students to develop AI-powered chatbots using Google Cloud Platform and Gemini.',
                    'Received the Developer of the Year award at the Google Awards 2025.'
                ]
            },
            {
                title: 'Web Development Lead',
                startDate: '2024-08',
                endDate: '2024-10',
                contributions: [
                    'Co-led a five-member web development team responsible for the development, deployment, and technical support of the University’s Club Fair and LaSallian Week websites.',
                    'Automated Google Drive uploads using Python, Watchdog, and the Google Drive API, facilitating the distribution of 500+ event photos over three days.'
                ]
            }
        ]
    },
    {
        domain: 'education',
        organization: 'University of St. La Salle',
        location: 'Bacolod City, Philippines',
        logoUrl: '/img/organizations/usls.jpg',
        positions: [
            {
                title: 'Bachelor of Science in Computer Science',
                startDate: '2023-08',
                endDate: '2027-05',
                contributions: [
                    'Major in Game Development, CGPA: 1.30',
                    'Relevant Courseworks: Data Structures & Algorithms, Software Engineering, Web Development, Artificial Intelligence, Computer Vision',
                    '8x Dean’s Lister'
                ]
            }
        ]
    },
    {
        domain: 'education',
        organization: 'University of Negros Occidental-Recoletos',
        location: 'Bacolod City, Philippines',
        logoUrl: '/img/organizations/unor.jpg',
        positions: [
            {
                title: 'STEM – Engineering and Information Technology',
                startDate: '2021-06',
                endDate: '2023-05',
                contributions: [
                    'Second Honors, Grade: 94%',
                    "UNO-R Rams Men's Basketball Team"
                ]
            }
        ]
    }
];
