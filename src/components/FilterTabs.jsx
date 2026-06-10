const FILTERS = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

function FilterTabs({ currentFilter, setCurrentFilter }) {
  return (
    <section className="mb-4 flex gap-1.5">
      {FILTERS.map((item) => (
        <button
          key={item.value}
          className={`flex-1 rounded-lg border-2 px-3 py-2 text-sm font-semibold transition ${
            currentFilter === item.value
              ? "border-[#672be0] bg-[#672be0] text-white"
              : "border-[#e0d6f7] text-gray-500 hover:border-[#672be0] hover:text-[#672be0]"
          }`}
          type="button"
          onClick={() => setCurrentFilter(item.value)}
        >
          {item.label}
        </button>
      ))}
    </section>
  );
}

export default FilterTabs;
