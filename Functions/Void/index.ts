export function logSystemEvent(event: string,
    severity: "info" | "warning" | "error"
): string {
    return (`SYSTEM ${severity.toUpperCase()}: ${event}`);
}
