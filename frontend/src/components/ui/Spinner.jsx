export default function Spinner({ size = 'md' }) {
  const s = size === 'sm' ? 'w-5 h-5 border-2' : size === 'lg' ? 'w-14 h-14 border-4' : 'w-8 h-8 border-3';
  return (
    <div className={`${s} rounded-full border-github-border border-t-github-blue animate-spin`} style={{ borderWidth: size === 'sm' ? 2 : size === 'lg' ? 4 : 3 }} />
  );
}

export function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <Spinner size="lg" />
    </div>
  );
}
