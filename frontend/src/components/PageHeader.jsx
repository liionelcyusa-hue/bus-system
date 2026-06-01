function PageHeader({ title, description }) {
  return (
    <div className="mb-5">
      <h2 className="text-2xl font-bold text-blue-50">{title}</h2>
      <p className="mt-1 text-sm text-blue-200/70">{description}</p>
    </div>
  );
}

export default PageHeader;
