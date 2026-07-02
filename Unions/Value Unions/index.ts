export type Priority = "low" | "medium" | "high" | "critical";

export function setPriority(level: Priority): number {
    const MODEL_PRIORITY: Record<Priority, number> = {
        low: 0,
        medium: 1,
        high: 2,
        critical: 3,
    };

    return MODEL_PRIORITY[level] ?? 0
}
