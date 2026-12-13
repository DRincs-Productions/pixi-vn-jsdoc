import JsdocPage from "@/components/jsdoc-page";
import { jsdocPixiVnRigby2dSource } from "@/lib/source";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
    const { slug } = await params;

    return <JsdocPage slug={slug} lib="pixi-vn-rigby2d" />;
}

export async function generateStaticParams() {
    return jsdocPixiVnRigby2dSource.generateParams();
}
