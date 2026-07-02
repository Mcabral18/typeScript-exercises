export function estimateResponseTime(
    promptLength: number = 100,
    modelType: string = "text",
) {
    const MODELS: Record<string, { base: number; multiplier: number }> = {
        text: { base: 2, multiplier: 0.01 },
        image: { base: 5, multiplier: 0.02 },
        code: { base: 3, multiplier: 0.05 },
    };

    const modelSelected = MODELS[modelType]
    if (!modelSelected) return 0;

    const responseTime = modelSelected.base + (modelSelected.multiplier * promptLength)
    return Math.round(responseTime)
}
