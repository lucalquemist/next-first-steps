import type { Metadata } from "next";


export const metadata: Metadata = {
 title: 'PricingPage',
 description: 'descrición de la pagina de precios',
 keywords: ['Pricing page', 'casAlquemist', 'información'],
};

export default function PricingPage() {
    return (
        <>
            <span className="text-7xl">Pricing Page</span>
        </>
    )
}