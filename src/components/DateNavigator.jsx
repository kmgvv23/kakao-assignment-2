import { addDays, formatKoreanDate, parseDateKey, toDateKey } from "../utils/date";

function DateNavigator({ selectedDate, setSelectedDate }) {
  const moveDate = (amount) => {
    const nextDate = toDateKey(addDays(parseDateKey(selectedDate), amount));
    setSelectedDate(nextDate);
  };

  return (
    <section className="mb-5 flex items-center justify-between rounded-[10px] bg-[#f0ebfc] px-4 py-3">
      <button
        className="px-2 text-3xl leading-none text-[#672be0] transition hover:opacity-60"
        type="button"
        onClick={() => moveDate(-1)}
        aria-label="이전 날짜"
      >
        ‹
      </button>
      <h2 className="text-center text-base font-semibold text-gray-800">{formatKoreanDate(selectedDate)}</h2>
      <button
        className="px-2 text-3xl leading-none text-[#672be0] transition hover:opacity-60"
        type="button"
        onClick={() => moveDate(1)}
        aria-label="다음 날짜"
      >
        ›
      </button>
    </section>
  );
}

export default DateNavigator;
