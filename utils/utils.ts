export function formatDate(date: string): string {
    const [year, month] = date.split('-').map(Number);

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        year: 'numeric'
    }).format(new Date(year, month - 1));
}

export function formatDuration(
    startDate: string,
    endDate: string | null
): string {
    return `${formatDate(startDate)} – ${
        endDate ? formatDate(endDate) : 'Present'
    }`;
}