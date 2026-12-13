import JsdocPage from "@/components/jsdoc-page";
import { jsdocPixiVnInventorySource } from "@/lib/source";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
    const { slug } = await params;

    return <JsdocPage slug={slug} lib="pixi-vn-inventory" />;
}

export async function generateStaticParams() {
    return jsdocPixiVnInventorySource.generateParams();
}
