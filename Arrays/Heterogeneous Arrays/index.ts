export function interpolateComment(
    id: number,
    comment: string,
    comments: (string | number)[],
): void {
    const index = comments.findIndex(item => item === id)
    if (index === -1) return
    comments[index] = comment;
}