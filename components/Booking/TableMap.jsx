const TableMap = ({ setSelectedTable, selectedTable, bookedTables }) => {
  function handleClick(tableNumber) {
    setSelectedTable(tableNumber);
  }
  const tables = [
    { number: 1, image: "/assets/icon/table1.svg" },
    { number: 2, image: "/assets/icon/table1.svg" },
    { number: 3, image: "/assets/icon/table2.svg" },
    { number: 4, image: "/assets/icon/table1.svg" },
    { number: 5, image: "/assets/icon/table3.svg" },
    { number: 6, image: "/assets/icon/table1.svg" },
    { number: 7, image: "/assets/icon/table1.svg" },
    { number: 8, image: "/assets/icon/table2.svg" },
    { number: 9, image: "/assets/icon/table1.svg" },
    { number: 10, image: "/assets/icon/table3.svg" },
    { number: 11, image: "/assets/icon/table1.svg" },
    { number: 12, image: "/assets/icon/table1.svg" },
    { number: 13, image: "/assets/icon/table2.svg" },
    { number: 14, image: "/assets/icon/table1.svg" },
    { number: 15, image: "/assets/icon/table3.svg" },
  ];

  return (
    <ul className="grid grid-cols-3 md:grid-cols-5 gap-3">
      {tables.map((table) => {
        const isBooked = bookedTables.includes(table.number);

        return (
          <li key={table.number}>
            <button
              type="button"
              disabled={isBooked}
              className={` relative w-full p-3 border-2 ${
                isBooked
                  ? "opacity-30 cursor-not-allowed border-transparent"
                  : selectedTable === table.number
                    ? "border-pink-500"
                    : "border-transparent"
              }`}
              onClick={() => handleClick(table.number)}
              aria-pressed={selectedTable === table.number}
              aria-label={`Table ${table.number}${isBooked ? ", booked" : ", available"}`}
            >
              <div className="relative mx-auto w-fit">
                <img src={table.image} alt="" className="block" />
                <span className="pointer-events-none absolute items-center left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-(--font-weight-bold)">
                  {table.number}
                </span>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default TableMap;
