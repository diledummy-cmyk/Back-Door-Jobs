import Image from 'next/image';
import { PlaceHolderImages } from './placeholder-images';

const getLogo = (id: string) => {
    const logo = PlaceHolderImages.find(img => img.id === id);
    if (!logo) return null;
    return <Image src={logo.imageUrl} alt={logo.description} width={40} height={40} className="rounded-md" data-ai-hint={logo.imageHint} />;
}

export const TechlogixLogo = () => getLogo('company-logo-1');
export const NetsolLogo = () => getLogo('company-logo-2');
export const HblLogo = () => getLogo('company-logo-3');
export const SystemsLogo = () => getLogo('company-logo-4');
export const UfoneLogo = () => getLogo('company-logo-5');
export const JazzLogo = () => getLogo('company-logo-6');
