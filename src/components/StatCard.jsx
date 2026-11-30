function StatCard({ icon, value, label, description }) {
  return (
    <div className="group bg-white rounded-2xl p-6 md:p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

      {/* ================= ICON ================= */}
      <div className="flex items-center justify-between mb-5">

        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl group-hover:bg-blue-600 transition-colors duration-300">
          <span className="group-hover:scale-110 transition-transform duration-300">
            {icon}
          </span>
        </div>

        <span className="text-blue-100 text-4xl font-bold">
          +
        </span>

      </div>

      {/* ================= VALUE ================= */}
      <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
        {value}
      </h3>

      {/* ================= LABEL ================= */}
      <p className="text-gray-800 font-semibold text-base">
        {label}
      </p>

      {/* ================= DESCRIPTION ================= */}
      {description && (
        <p className="text-gray-500 text-sm mt-2 leading-relaxed">
          {description}
        </p>
      )}

    </div>
  );
}

export default StatCard;