type BadgeProps = { text: string; tone?: 'info' | 'warn' | 'danger' };

export function Badge({ text, tone = 'info' }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{text}</span>;
}
