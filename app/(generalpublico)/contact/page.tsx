import type { Metadata } from "next";


export const metadata: Metadata = {
 title: 'ContactPage',
 description: 'descrición de la pagina de contacto',
 keywords: ['Contact page', 'casAlquemist', 'información'],
};

export default function ContactPage() {
    return (
        <>
            <span className="text-7xl">Contact Page</span>
        </>
    )
}