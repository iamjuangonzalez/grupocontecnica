import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site, SITE_URL } from "@/lib/site";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	variable: "--font-plus-jakarta",
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: "Grupo Contécnica – Constructora, Gerencia e Interventoría de Obras",
		template: "%s | Grupo Contécnica",
	},
	description: site.description,
	keywords: [
		"constructora",
		"constructora en Bogotá",
		"empresa de construcción",
		"construcción y remodelación",
		"gerencia de proyectos",
		"interventoría",
		"interventoría de obra",
		"construcción",
		"Colombia",
		"Bogotá",
	],
	authors: [{ name: site.name }],
	creator: site.name,
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		locale: "es_CO",
		url: SITE_URL,
		siteName: site.name,
		title: "Grupo Contécnica – Constructora, Gerencia e Interventoría de Obras",
		description: site.description,
		images: [{ url: "/hero-construction.jpg", width: 1920, height: 1080, alt: site.name }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Grupo Contécnica – Constructora, Gerencia e Interventoría de Obras",
		description: site.description,
		images: ["/hero-construction.jpg"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: { index: true, follow: true, "max-image-preview": "large" },
	},
};

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "GeneralContractor",
	name: site.name,
	description: site.description,
	url: SITE_URL,
	email: site.email,
	telephone: site.telephone,
	image: `${SITE_URL}/hero-construction.jpg`,
	logo: `${SITE_URL}/logo-contecnica.jpg`,
	contactPoint: site.phones.map((p) => ({
		"@type": "ContactPoint",
		telephone: p.tel,
		contactType: "customer service",
		availableLanguage: "es",
	})),
	address: {
		"@type": "PostalAddress",
		streetAddress: site.address.street,
		addressLocality: site.address.city,
		addressRegion: site.address.region,
		addressCountry: site.address.country,
	},
	areaServed: [site.areaServed, "Guyana"],
	knowsAbout: ["Construcción", "Remodelaciones", "Gerencia de proyectos", "Interventoría de obra", "Presupuestos de obra"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="es" className={`${inter.variable} ${plusJakartaSans.variable}`}>
			<body>
				{children}
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			</body>
		</html>
	);
}
