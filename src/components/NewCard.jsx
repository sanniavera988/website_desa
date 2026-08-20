function NewsCard({
  image,
  category,
  title,
  date,
  description,
}) {
  return (
    <article className="news-card">

      <div
        className="news-image"
        style={{
          backgroundImage: `url(${image})`,
        }}
      >
        <span>
          {category}
        </span>
      </div>

      <div className="news-content">

        <small>
          {date}
        </small>

        <h3>
          {title}
        </h3>

        <p>
          {description}
        </p>

        <button>
          Baca Selengkapnya →
        </button>

      </div>

    </article>
  );
}

export default NewsCard;