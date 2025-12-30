import { useFilter } from "../contexts/FilterContext";
import type { FilterType } from "../contexts/FilterContext";

export default function FilterButtons() {
  const { filter, setFilter } = useFilter();

  const filters: FilterType[] = ["all", "active", "completed"];

  return (
    <div>
      {filters.map(f => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          disabled={filter === f}
        >
          {f}
        </button>
      ))}
    </div>
  );
}