/**
 * PageHeader Component
 * Displays a branded gradient header banner for main pages
 * Consistent styling across all menu pages (Library, Groups, Chains, etc.)
 */
export const PageHeader = ({
  title,
  subtitle,
  className = ''
}) => {
  return (
    <div className={`w-full bg-gradient-to-r from-brand via-brand-pink to-brand-orange text-white py-12 px-4 ${className}`}>
      <div className="max-w-full mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-3 font-poppins">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-white/90 font-poppins max-w-full whitespace-nowrap overflow-hidden text-ellipsis">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
