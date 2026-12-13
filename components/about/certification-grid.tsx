import { CERTS } from '@/utils/contents';
import { CertificateCard } from './certificate-card';

export const CertificationsGrid = () => (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map(cert => (
            <li key={cert.path} className="min-w-0">
                <CertificateCard {...cert} />
            </li>
        ))}
    </ul>
)