import { IoMail } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { BiLogoFirebase } from "react-icons/bi";
import { 
    Project, 
    Feature, 
    TechStack, 
    Certificate,
    BackgroundInfo,
    PaperDetails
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
    SiFlask,
    SiDocker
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
    { icon: SiDocker, name: 'Docker', type: 'tool' },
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
                ['Next.js', 'Google Cloud Platform', 'Gemini AI', 'FastAPI', 'ONNX Runtime', 'Vercel', 'Docker'].includes(t.name)
            ))
        ],
        highlights: [
            'Fine-tuned ResNet50V2 across 10 skin lesion categories, achieving 85.27% accuracy and 83.25% macro F1 on an independent test set of 224 images.',
            'Built a two-stage U-Net and ResNet50V2 inference pipeline in FastAPI and reduced model size from 300 MB to 90 MB using ONNX.',
            'Implemented expert-guided safeguards for LLM-generated explanations, including domain scoping and confidence gating.',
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
        imgPath: '/img/projects/eskolar.png',
        tags: [
            ...TECH_STACK.filter(t => (
                ['Next.js', 'TypeScript', 'Supabase'].includes(t.name)
            )),
            "RAG",
            "AI",
        ],
        highlights: [
            'Led technical development of a student-facing scholarship prototype with profiles, discovery, matching, and application tracking using demo data.',
            'Combined CHED 2019 eligibility scoring with semantic profile matching and built a RAG chatbot using USLS scholarship data.',
            'Earned National Finalist recognition at NextGenPH (top 10 of 400+ entries) and Wildcard Finalist recognition at Disruptor X 2026 (top 10 of 300+ entries).',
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
        )),
        highlights: [
            'Built a disaster preparedness prototype for communities near Mount Kanlaon, with a crowdsourced bulletin, an interactive evacuation map, and a RAG-assisted chatbot.',
            'Integrated more than 1,000 historical records from DOST-PHIVOLCS and NDRRMC reports spanning 2021–2025.',
            'Used the Maps JavaScript and Places APIs to show nearby evacuation centers outside the 6 km danger-zone boundary used in the prototype.',
        ]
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


export const PAPERS: PaperDetails[] = [
    {
        title: 'Smart Gate: An Edge-Based Facial Recognition System Using LS-Face',
        authors: ['John Roland L. Octavio', 'Kyle Yuan Y. Uy', 'Andrew P. Eroyla', 'Weon Geun Oh'],
        context: 'International Workshop on Frontiers of Computer Vision (IW-FCV)',
        year: 2026,
        abstract: `Edge computing enables data processing close to the source, reducing dependence on remote computing resources and supporting low-latency applica-tions. For edge-based facial recognition, performing face detection, feature ex-traction, and recognition directly on the edge device can reduce data transmission requirements and support privacy-preserving processing. However, resource-constrained edge devices require facial recognition approaches that balance com-putational efficiency and recognition robustness. This study deploys LS-Face, a hybrid facial recognition pipeline combining lightweight LBPH recognition with SFace-based escalation, on a Raspberry Pi 5. A unified La Salle Feature Database containing original, augmented, and real-world facial samples was constructed, comprising 36 identities and 12,005 successfully enrolled images, with each im-age represented by both LBPH and SFace features. Independence testing was used to establish the decision thresholds governing the LS-Face cascade, while held-out evaluation was used to assess recognition behavior and complementarity between the two recognition stages. LS-Face achieved an accuracy of 88.36%, matching Direct SFace with 100.00% decision parity, while reducing mean recognition-stage latency from 8.300 ms to 7.015 ms, corresponding to a 15.48% reduction. On the Raspberry Pi 5, the complete inference pipeline achieved a mean latency of 134.85 ms and a processing rate of 6.95 FPS. These results demonstrate the feasibility of deploying LS-Face for local facial recognition on a resource-constrained edge platform while preserving the recognition behavior of the SFace reference. The study provides an implementation and evaluation of LS-Face on Raspberry Pi 5 and establishes a foundation for future optimization and hardware-accelerated edge deployment.`,
        url: 'https://drive.google.com/file/d/1Zyhvg5h580LvMq4eCBcMULTvsUAAJ9rv/view?usp=sharing'
    },
    {
        title: 'Dermasight: A Web-Based Application for Skin Lesion Analysis Using Deep Learning with LLM-Generated Descriptive Insights',
        authors: ['John Roland L. Octavio', 'Jul Leo S. Javellana', 'Raean Chrissean R. Tamayo', 'Oscar Gabriel B. La-anan'],
        context: 'Undergraduate Thesis',
        year: 2026,
        abstract: `Skin diseases affect nearly one-third of the global population, and most can be successfully treated if detected early. However, timely dermatological evaluation remains out of reach for many because of limited access to specialists and the lack of reliable, easy-to-understand information. Although artificial intelligence has produced promising models for skin lesion analysis, most remain in experimental environments and are inaccessible to general users. This study aimed to develop Dermasight, a web-based application that lets users assess skin concerns using their own phone camera. The system segments skin lesions, classifies them into ten categories, and generates non-diagnostic descriptions using a large language model. This research is a mixed-method developmental study combining expert interviews, model development, and user evaluation. Two licensed dermatologists in Bacolod City validated the lesion classes and description content, and seventy-one (71) public beta testers evaluated the application. The segmentation model achieved a mean Dice score of 85.02% and mean IoU of 77.06%, showing acceptable overlap with ground-truth masks. The classification model achieved 85.27% accuracy and a macro F1-score of 83.25%, demonstrating the effectiveness of transfer learning for identifying skin conditions across ten categories. Beta testers rated the system "Strongly Agree" on accuracy, usefulness, and user experience, with a mean SUS score of 90.70 (Excellent), indicating high acceptability among intended users. The findings demonstrate the technical feasibility and high user acceptance of Dermasight as a preliminary and non-diagnostic skin lesion analysis application. However, further clinical validation is necessary to establish its reliability and effectiveness in real-world screening scenarios.`,
        url: 'https://drive.google.com/file/d/10qgOhYzp2F4IY7_n6tC3O4vCTEi9c0gt/view?usp=sharing'
    },
    {
        title: 'Integration of Arduino-Based Automated Irrigation System with Moisture Detector: Interactive Smartphone Application',
        authors: ['John Roland L. Octavio', 'Timothy James M. Silonga', 'Franznell Jonn T. Bedaure', 'Archie Dane Arielle M. Gemarino', 'Andrei Benedict L. Eusebio'],
        context: 'Senior High School Capstone',
        year: 2023,
        abstract: `Withered crops seen on irrigation systems has always been a major problem in the agricultural field due to loss of moisture content prior to lack of monitoring. To address the said problem, this study aims to construct a model of an automated irrigation system controlled by an interactive smartphone application with the help of Arduino programming to manipulate the water flow, rate, and timing of water application to align with soil absorption and water holding capabilities. The researchers utilized Arduino UNO R3 as the central controller unit of the system, three (3) capacitive soil moisture sensors, solenoid valve, and invented smartphone application to set up the irrigation system and applying the subsurface drip-irrigation technique. During the experimentation, the data was obtained by the information printed on the UI and performance of the system. Then, using the moisture percentage formula, the moisture values were converted into rates with respect to the calibrated threshold values. By utilizing one-way ANOVA, the result showed that there was no significant difference on the deviated values of moisture sensors. The use of Pearson Product Moment Correlation accepted the null hypothesis as there was a strong significant relationship between the distance of the user from the HC-05 Bluetooth module and the response time of the system. As a result, the researchers successfully constructed the Arduino-based irrigation system to address the problem concerning plant deaths due to lack of monitoring.`,
        url: 'https://drive.google.com/file/d/1K3vwzX-WiXpz8XmCh4ZdNzuv0ZkYv0_p/view?ths=true'
    }
]
