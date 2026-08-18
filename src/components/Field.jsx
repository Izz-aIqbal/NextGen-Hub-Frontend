export default function Field({ label, type = 'text', id, ...props }) {
  return (
    <label htmlFor={id} className="block">
      <span className="text-[13px] font-medium text-on-surface-variant">{label}</span>
      <input
        id={id}
        type={type}
        className="mt-1.5 w-full h-11 rounded-md bg-surface-container-lowest border border-brand-border px-3.5 text-[14px] text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30 transition-colors"
        {...props}
      />
    </label>
  )
}
