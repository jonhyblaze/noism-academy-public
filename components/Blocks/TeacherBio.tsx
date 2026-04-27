import SocialMediaIcon from "@/components/UI/SocialMediaIcon"
import { cn } from "@/lib/utils"
import type { Teacher } from "@/types/models"

const TeacherBio = (teacher: Teacher) => {
  return (
    <div className="md:py-16">
      <h6 className=" w-fit menu-item">{teacher?.label ? teacher.label : "Experienced"}</h6>
      <h3 className="h3 py-4">{teacher?.title ? teacher.title : "Meet your Teacher"}</h3>
      <p className={cn("subtitle pb-6 lg:w-4/5 lg:pb-10 ")}>{teacher?.bio}</p>
      <div className="flex gap-6">
        <SocialMediaIcon type="instagram" variation="black" link={teacher?.instagramUrl} />
        {teacher?.websiteUrl && (
          <SocialMediaIcon type="website" variation="black" link={teacher?.websiteUrl} />
        )}
        {teacher?.facebookUrl && (
          <SocialMediaIcon type="facebook" variation="black" link={teacher?.facebookUrl} />
        )}
      </div>
    </div>
  )
}

export default TeacherBio
