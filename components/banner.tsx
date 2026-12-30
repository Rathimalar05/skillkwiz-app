import Image from "next/image"

export default function Banner() {
  return (
    <div className="relative">
      <div className="banner_div">
        <Image
          src="/images/homepage/Carousel/Drivers License.jpg"
          alt="Skill Assessment banner"
          width={1200}
          height={675}
          className="w-full h-[420px] object-cover z-10"
        />
        <Image
          src="/images/homepage/Carousel/Pick - Laptop.jpg"
          alt="Quiz Excellence banner"
          width={1200}
          height={675}
          className="w-full h-[420px] object-cover"
        />
        <Image
          src="/images/homepage/Carousel/Secure Center.jpg"
          alt="Learning Journey banner"
          width={1200}
          height={675}
          className="w-full h-[420px] object-cover"
        />
        <Image
          src="/images/homepage/Carousel/Skill Library.jpg"
          alt="Hiring Simplified banner"
          width={1200}
          height={675}
          className="w-full h-[420px] object-cover"
        />
      </div>
    </div>
  )
}

