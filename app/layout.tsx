import type { Metadata } from "next";
import "./globals.css";
import PageTransition from "@/components/animations/PageTransition";

export const metadata: Metadata = {
    title: "Urban Rhythm | Clothing Store",
    description: "Premium urban apparel for the concrete jungle. High contrast. High performance.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                <PageTransition>
                    {children}
                </PageTransition>
            </body>
        </html>
    );
}
