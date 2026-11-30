export default function PageHeader({ title, description }) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="container-main py-12">
        <div className="max-w-3xl">
          <div className="mb-3 text-sm font-medium text-blue-700">
            Pemerintah Desa Sembon
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {title}
          </h1>

          <p className="mt-3 leading-7 text-slate-500">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}