export default function MenuToggle({ controls, open, onClick, label = 'Toggle menu', className, ref }) {
  return (
    <button ref={ref} type="button" aria-controls={controls} aria-expanded={open} aria-label={label}
      onClick={onClick} className={`flex size-11 items-center justify-center rounded-lg border border-white/20 ${className}`}>
      <span className="relative block h-3.5 w-5" aria-hidden="true">
        <span className={`absolute left-0 h-0.5 w-5 bg-white transition-transform ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
        <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
        <span className={`absolute left-0 h-0.5 w-5 bg-white transition-transform ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
      </span>
    </button>
  )
}
