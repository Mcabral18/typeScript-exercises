export function getTicketInfo(id: string | number): string {
    let numericId: number;

    if (typeof id === 'string') {
        const parts = id.split('-');
        const valueToParse = parts.length > 1 ? parts[1] : parts[0];
        numericId = parseInt(valueToParse, 10);
    } else {
        numericId = id;
    }

    return `Processing ticket: ${numericId}`;
}