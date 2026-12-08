export function AchievementList({ items }: { items: string[] }) {
    return (
        <ul className="achievement-list list-disc space-y-1 pl-4 text-xs text-body">
            {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
    );
}
