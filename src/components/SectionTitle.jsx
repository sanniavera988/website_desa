function SectionTitle({ title, subtitle, center = true }) {
  return (
    <div
      className={`mb-4 ${
        center ? "text-center mx-auto" : "text-left"
      } max-w-3xl`}
    >
      {/* Label kecil */}
      <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-1">
      </span>

      {/* Judul */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-1 text-gray-600 text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}

    </div>
  );
}

export default SectionTitle;