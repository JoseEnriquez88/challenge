export function Spinner({ label = 'Cargando' }: { label?: string }) {
  return (
    <div role="status" className="flex justify-center p-4">
      <span
        aria-hidden="true"
        className="border-line border-t-accent size-6 animate-spin rounded-full border-2"
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
