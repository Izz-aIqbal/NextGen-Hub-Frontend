import logo from '../assets/logo.png'

export default function Logo({ size = 28, withWordmark = true, className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src={logo}
        alt="NextGen Hub"
        width={size}
        height={size}
        className="rounded-md"
        style={{ width: size, height: size }}
      />
      {withWordmark && (
        <span className="font-semibold text-on-surface tracking-tight" style={{ fontSize: size * 0.62 }}>
          NextGen Hub
        </span>
      )}
    </div>
  )
}
