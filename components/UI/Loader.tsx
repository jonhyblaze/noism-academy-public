export default function Loader({ className }: {className?: string}) {
  return (
    <div className={`loader ${className ?? ""}`}>
      <div className="loader-square"></div>
      <div className="loader-square"></div>
      <div className="loader-square"></div>
      <div className="loader-square"></div>
      <div className="loader-square"></div>
      <div className="loader-square"></div>
      <div className="loader-square"></div>
    </div>
  )
}
