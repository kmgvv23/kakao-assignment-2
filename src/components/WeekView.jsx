import { addDays, parseDateKey, toDateKey } from "../utils/date";

const DAY_NAMES = ["월", "화", "수", "목", "금", "토", "일"];

function WeekView({ weekBaseDate, selectedDate, setSelectedDate, setWeekBaseDate, todos }) {
  const weekDates = Array.from({ length: 7 }, (_, index) =>
    toDateKey(addDays(parseDateKey(weekBaseDate), index)),
  );
  const today = toDateKey(new Date());

  const countByDate = (dateKey) => todos.filter((todo) => todo.date === dateKey).length;

  return (
    <section className="mb-3 flex items-center gap-1">
      <button
        className="shrink-0 px-1 text-3xl leading-none text-[#672be0] transition hover:opacity-60"
        type="button"
        onClick={() => setWeekBaseDate(toDateKey(addDays(parseDateKey(weekBaseDate), -7)))}
        aria-label="이전 주"
      >
        ‹
      </button>
      <div className="grid flex-1 grid-cols-7 gap-1">
        {weekDates.map((dateKey, index) => {
          const isSelected = dateKey === selectedDate;
          const isToday = dateKey === today;
          const todoCount = countByDate(dateKey);

          return (
            <button
              key={dateKey}
              className={`flex min-h-[66px] flex-col items-center justify-center gap-0.5 rounded-[10px] border-2 px-1 py-2 text-center transition ${
                isSelected
                  ? "border-[#672be0] bg-[#672be0] text-white"
                  : isToday
                    ? "border-[#672be0] bg-[#f5f4fa] text-[#672be0]"
                    : "border-transparent bg-[#f5f4fa] text-gray-700 hover:border-[#672be0]"
              }`}
              type="button"
              onClick={() => setSelectedDate(dateKey)}
            >
              <span className={`text-[0.7rem] ${isSelected ? "text-white" : "text-gray-400"}`}>
                {DAY_NAMES[index]}
              </span>
              <span className="text-sm font-bold">{Number(dateKey.split("-")[2])}</span>
              <span className={`min-h-4 text-[0.68rem] ${isSelected ? "text-white" : "text-gray-400"}`}>
                {todoCount > 0 ? `${todoCount}개` : ""}
              </span>
            </button>
          );
        })}
      </div>
      <button
        className="shrink-0 px-1 text-3xl leading-none text-[#672be0] transition hover:opacity-60"
        type="button"
        onClick={() => setWeekBaseDate(toDateKey(addDays(parseDateKey(weekBaseDate), 7)))}
        aria-label="다음 주"
      >
        ›
      </button>
    </section>
  );
}

export default WeekView;
