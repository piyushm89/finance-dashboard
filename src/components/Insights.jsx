function Insights({ transactions }) {
  const categoryTotals = {};
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
      totalExpense += t.amount;
    } else {
      totalIncome += t.amount;
    }
  });

  let highestCategory = "";
  let max = 0;

  for (let key in categoryTotals) {
    if (categoryTotals[key] > max) {
      max = categoryTotals[key];
      highestCategory = key;
    }
  }

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md mt-6">
      <h3 className="text-xl font-bold mb-4">Insights</h3>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-100 p-4 rounded-lg">
          💡 Highest: <strong>{highestCategory}</strong>
        </div>

        <div className="bg-green-100 p-4 rounded-lg">
          💸 Total Expense: <strong>₹{totalExpense}</strong>
        </div>

        <div className="bg-yellow-100 p-4 rounded-lg">
          📈 Status:{" "}
          <strong>
            {totalIncome > totalExpense ? "Saving" : "Overspending"}
          </strong>
        </div>
      </div>
    </div>
  );
}

export default Insights;