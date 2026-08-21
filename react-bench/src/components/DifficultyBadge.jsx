export default function DifficultyBadge({ difficulty }) {
  return <span className={`difficulty ${difficulty}`}>{difficulty}</span>;
}
