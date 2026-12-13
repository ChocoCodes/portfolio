"use client";

import { CertificationsGrid } from "./certification-grid";

export const Certifications = () => (
    <section aria-labelledby="certifications-heading" className="space-y-6 pb-8">
        <div className="space-y-2">
            <h2
                id="certifications-heading"
                className="font-sora text-3xl text-default md:text-5xl"
            >
                certifications.
            </h2>
            <p className="font-manrope text-base text-secondary md:text-xl">
                Certifications from platforms, programs, and trainings I have completed.
            </p>
        </div>

        <CertificationsGrid />
    </section>
)