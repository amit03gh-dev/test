'use client';


type SlideData = {
  src: string;
  title?: string;
  subTitle?: string;
  buttonText?: string;
  layout?: "left" | "center" | "custom" | "right";
  textColor?: string;
  customClass?: string;
};
import SliderComp from "../Slider";

export default function HomeComp() {
  const sliderImages: SlideData[] = [
    {
      src: 'https://traxsmart.in/media/bg-blue.png',
      title: 'Software Development',
      // subTitle: 'm2m eSim Services',
      buttonText: 'Discover more',
      layout: 'left' as const,   // ✅ TS now accepts it
      textColor: 'text-white',
    },
    {
      src: 'https://traxsmart.in/media/banner/saas.jpg',
      
    },
    {
      src: 'https://traxsmart.in/media/bg-blue.png',
      title: 'm2m eSim Services',
      subTitle: 'm2m eSim Services',
      buttonText: 'Discover more',
      layout: 'left' as const,   // ✅ TS now accepts it
      textColor: 'text-white',
    },
    {
      src: 'https://traxsmart.in/media/banner/esim.jpg',
      
    },
    {
      src: 'https://traxsmart.in/media/bg-blue.png',
      title: 'Track Anything, anywhere anytime',
      subTitle: '',
      buttonText: 'Discover more',
      layout: 'left' as const,   // ✅ TS now accepts it
      textColor: 'text-white',
    },
    {
      src: 'https://traxsmart.in/media/banner/gps.jpg',
      
    },
    {
      src: 'https://traxsmart.in/media/bg-blue.png',
      title: 'Hardware design and manufacturing',
      subTitle: 'ELECTRONICS MANUFACTURING SERVICES',
      buttonText: 'Discover more',
      layout: 'left' as const,   // ✅ TS now accepts it
      textColor: 'text-white',
    },
    {
      src: 'https://traxsmart.in/media/banner/ems.jpg',
      
    }
    // {
    //   src: 'https://traxsmart.in/media/banner/ems.jpg',
    //   title: 'AI-powered IoT Solutions',
    //   subTitle: 'INNOVATING TOMORROW',
    //   layout: 'center' as const,  // ✅
    //   textColor: 'text-light',
    //   buttonText: 'Learn more',
    // },
    // {
    //   src: 'https://traxsmart.in/media/banner/esim.jpg',
    //   title: 'Custom Slide Layout',
    //   subTitle: 'FULL FLEXIBILITY',
    //   layout: 'custom' as const,  // ✅
    //   customClass:
    //     'flex-column justify-content-start align-items-end text-end p-5',
    //   textColor: 'text-warning',
    // },
  ];

  return (
    <div id="home">
      <SliderComp
      images={sliderImages}
      slidesPerView={2}
      width={800}
      height={700}
      gap={0}
      showNavigation={false}
      showPagination={false}
      slidesPerGroup={2}
      breakpoints={{
        0: { slidesPerView: 1 },   // Mobile
        768: { slidesPerView: 2 }, // Tablet & Desktop
      }}
    />
    </div>
    
  );
}
