import { useNavigate } from "react-router-dom";
import Icon from "./icon";

function NewsCard({ id, image, title, date, description, kategori }) {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate(`/berita/${id}`);
  };

  return (
    <article className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">

      {/* ================= IMAGE ================= */}
            <div className="relative h-56 overflow-hidden">

              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-500"
              />

      </div>

            {/* ================= CONTENT ================= */}
            <div className="p-4">

        {/* Kategori & Date */}
                <div className="flex items-center justify-between gap-2 mb-3">

                  {kategori && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                      {kategori}
                    </span>
                  )}

                  <div className="flex items-center gap-1.5 ml-auto">
                    <Icon name="calendar" className="h-3.5 w-3.5 text-gray-400" />
                    <span className="text-gray-500 text-xs">
                      {date}
                    </span>
                  </div>

                </div>

        {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-snug">
                  {title}
                </h3>

        {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                  {description}
                </p>

                {/* Read More Toggle */}
                                                <div className="pt-4 border-t border-gray-100">
                                                  <button
                                                    type="button"
                                                    className="inline-flex items-center gap-1.5 text-blue-600 font-semibold text-sm hover:text-blue-800 transition"
                                                    onClick={handleReadMore}
                                                  >
                                                    Baca Selengkapnya
                                                    <Icon name="arrowRight" className="h-3.5 w-3.5" />
                                                  </button>
                                                </div>

      </div>

    </article>
  );
}

export default NewsCard;