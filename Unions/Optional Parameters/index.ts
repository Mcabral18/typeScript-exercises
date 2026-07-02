export function calculateApiCost(numReqs: number, tier: string = 'standard'): number {

    const tierCost: Record<string, number> = {
        standard: 0.10,
        pro: 0.05,
        enterprise: 0.03
    }

    const costPerReq = tierCost[tier] ?? tierCost.standard

    return numReqs * costPerReq;
}