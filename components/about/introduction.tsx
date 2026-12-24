"use client";

import { StaggerWrapper } from "../stagger-wrapper";

export const Introduction = () => {
    return (
        <StaggerWrapper 
            delay={ 0.1 }
            className="flex flex-col gap-3 w-full text-default leading-relaxed"
        >
            <h1 className="mb-4 font-sora text-3xl md:text-5xl">
                about <span className="text-accent">jhong.</span>
            </h1>
            <p className="font-manrope text-sm md:text-xl">
                I&apos;m a fourth-year Computer Science student aspiring to become a Software Engineer. Ironically, I used to dislike programming in junior high school and spent most of my time in the computer lab enjoying the air conditioning. That changed in Grade 12 when I built an IoT system for our capstone project.
                Throughout college, I&apos;ve developed my technical and leadership skills as Chief Technology Officer and Web Development Lead, exploring modern web technologies and leading collaborative initiatives. Much like building LEGO, I approach programming by breaking complex problems into simpler pieces, guided by simplicity, practicality, and algorithmic thinking.
            </p>
        </StaggerWrapper>
    )
}