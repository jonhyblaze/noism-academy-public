import VideoPlayer from "@/components/VideoPlayer"

type IntroVideoProps = {
  text?: {
    title: string
    subtitle: string
  }
  src: string | null | undefined
  poster?: string | null | undefined
  videoId: string | null | undefined
  className?: string
}

const IntroductionVideo: React.FC<IntroVideoProps> = ({
  text,
  src,
  poster,
  videoId,
  className = ""
}) => {
  if (!src || !videoId) return null

  return (
    <section className={className}>
      {text && (
        <article className="px-2 pb-10 lg:mx-auto xl:w-2/3 text-center">
          <h3 className="h3 pb-4">{text.title}</h3>
          <p className="subtitle">{text.subtitle}</p>
        </article>
      )}
      <VideoPlayer src={src} poster={poster ?? ""} videoId={videoId} mediaType="video" videoType="introVideo" />
    </section>
  )
}

export default IntroductionVideo
