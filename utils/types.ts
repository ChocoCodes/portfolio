import type { IconType } from "react-icons";

export type ProjectTag = string | TechStack;
export type Background = "experience" | "education"; 

export type Project = {
    name: string;
    description: string;
    category: string;
    githubLink?: string;
    demoLink?: string;
    imgPath?: string;
    isFeatured?: boolean;
    competition?: string;
    tags?: ProjectTag[];
    highlights?: string[];
}

export type Feature = {
    achievement: string;
    competition: string;
    organizer: string;
    featureLink: string;
    title: string;
}

export type TechStack = {
    icon: IconType;
    name: string;
    type: "language" | "tool" | "database" | "framework" | 'ai & data science'; 
}

export type Certificate = {
    title: string;
    path: string;
    id?: string;
    obtainedOn?: string;
}

export interface Message {
    id: string;
    sender: "John O." | "me";
    message: string;
}

export interface Position {
    title: string;
    startDate: string;
    endDate: string | null;
    contributions?: string[];
}

export interface BackgroundInfo {
    domain: Background;
    organization: string;
    location: string;
    logoUrl?: string;
    positions: Position[];
}

export type PaperDetails = {
    title: string;
    authors: string[];
    context: string;
    year: number;
    abstract: string;
    url?: string;
}