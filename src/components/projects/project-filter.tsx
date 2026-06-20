"use client";

export function ProjectFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: {
  categories: readonly string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter projects by category"
    >
      {categories.map((category) => {
        const isActive = category === activeCategory;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(category)}
            className={`focus-visible:ring-ring/30 rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 ${
              isActive
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
