import { 
  Introduction,
  TechStackSection,
  Certifications,
  Tabs
 } from '@/components/about/_components';

export const metadata = {
    title: "About",
    description: "Learn more about John Octavio, his experience, skills, and interests in software development."
};


export default function About() {
  return (
    <>
      <section className="flex flex-col gap-8 md:gap-20 w-full font-manrope">
        <Introduction />
        <TechStackSection />
        <Tabs />
        <Certifications />
      </section>
    </>
  )
}