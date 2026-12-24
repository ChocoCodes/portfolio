import Image from 'next/image';
import { Certificate } from '@/utils/types';

export const CertificateCard = ({ title, path, id, obtainedOn }: Certificate) => {
    return (
        <div className="flex flex-col gap-3">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-md hover:shadow-lg border border-default/25">
                <Image 
                    fill
                    src={ path }
                    sizes="(min-width: 1312px) 411px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    alt={`${title} Certificate`}
                    className="object-cover rounded-lg hover:scale-105 transition-transform duration-200"
                />
            </div>
            <div className="flex flex-col justify-between items-start gap-1">
                { obtainedOn && <p className='text-secondary text-[10px] md:text-base'>{ obtainedOn }</p> }
                <p className='text-[10px] md:text-lg font-medium font-sora'>{ title }</p>
                { id && <p className="italic text-secondary text-[10px] md:text-base">{ id }</p> }
            </div>
        </div>
    )
}

