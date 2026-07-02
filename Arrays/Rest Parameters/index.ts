export function formatLabels(...labels: string[]): string {
    if (!labels.length) return "No Labels";
    if (labels.length === 1) return `Label: ${labels[0]}`;
    return `Labels: ${labels.join(", ")}`;
}
