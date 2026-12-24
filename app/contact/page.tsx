import { ContactLinks, ContactBanner, Invite } from '@/components/contact/_components';

export const metadata = {
    title: "Contact",
    description: "Get in touch with John Octavio to discuss projects, collaborations, or opportunities."
};


export default function Contact() {
    return (
      <>
        <div className="flex flex-col gap-10 lg:gap-6 lg:flex-row lg:justify-between items-center font-manrope my-auto">
          <ContactLinks />
          <div className="flex flex-col items-end text-end gap-4">
            <ContactBanner />
            <Invite />
          </div>
        </div>
      </>
    )
}