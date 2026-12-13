import {
    getLLMText,
    jsdocNqtrSource,
    jsdocPixiVnAiSource,
    jsdocPixiVnInkSource,
    jsdocPixiVnJsonSource,
    jsdocPixiVnLive2dSource,
    jsdocPixiVnSource,
    jsdocPixiVnSpineSource,
    jsdocAssetpackPluginAsepriteSource,
    jsdocPixiVnRigby2dSource,
    jsdocPixiVnInventorySource,
} from "@/lib/source";

export const revalidate = false;

export async function GET() {
    const jsdocScan = [
        ...jsdocPixiVnSource.getPages(),
        ...jsdocPixiVnJsonSource.getPages(),
        ...jsdocPixiVnInkSource.getPages(),
        ...jsdocNqtrSource.getPages(),
        ...jsdocPixiVnSpineSource.getPages(),
        ...jsdocPixiVnLive2dSource.getPages(),
        ...jsdocPixiVnAiSource.getPages(),
        ...jsdocAssetpackPluginAsepriteSource.getPages(),
        ...jsdocPixiVnRigby2dSource.getPages(),
        ...jsdocPixiVnInventorySource.getPages(),
    ].map(getLLMText);

    const scannedJsdoc = await Promise.all(jsdocScan);

    return new Response(scannedJsdoc.join("\n\n"));
}
