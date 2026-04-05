function SummaryCard({ title, amount }) {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-6 shadow-lg hover:scale-105 transition">
      <h3 className="text-sm opacity-80">{title}</h3>
      <p className="text-3xl font-bold mt-2">₹{amount}</p>
    </div>
  );
}

export default SummaryCard;