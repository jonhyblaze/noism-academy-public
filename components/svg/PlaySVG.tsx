type PlaySVGProps = {
  className?: string
  style?: object
}

const PlaySVG = ({ className = "", style }: PlaySVGProps) => (
  <svg
    className={className}
    style={{ ...style }}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true">
    <path d="M8 5v14l11-7z" />
  </svg>
)

export default PlaySVG
