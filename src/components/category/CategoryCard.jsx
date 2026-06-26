export default function CategoryCard({
  category,
  selected,
  onClick,
}) {
  return (
    <button
      className={`category-card ${selected ? "selected" : ""}`}
      style={{ background: category.color }}
      onClick={() => onClick(category.name)}
    >
      <strong>{category.name}</strong>

      <img
        src={category.image}
        alt={category.name}
      />
    </button>
  );
}
