export function averageScore(ratings: number[]): number {
    if (!ratings.length) return 0;

    return ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
}