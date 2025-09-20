'use client';

import SliderComp from "../Slider";

export default function OurPartnersComp() {
    const sliderImages = [
        { src: 'https://picsum.photos/id/1015/1200/600', alt: 'Mountain View' },
        { src: 'https://picsum.photos/id/1025/1200/600', alt: 'Dog Portrait' },
        { src: 'https://picsum.photos/id/1035/1200/600', alt: 'Forest Path' },
        { src: 'https://picsum.photos/id/1045/1200/600', alt: 'Ocean Waves' },
        { src: 'https://picsum.photos/id/1055/1200/600', alt: 'City Skyline' },
        { src: 'https://picsum.photos/id/1025/1200/600', alt: 'Dog Portrait' },
    ];

    return (
        <section className="py-5">
            <div className="container">
                <h2 className="text-center fw-bold mb-4">Our Empanelments</h2>
                <div className="mx-auto" style={{ maxWidth: "800px"}}>
                    <SliderComp
                        images={sliderImages}
                        slidesPerView={4}
                        width={100}
                        height={100}
                        gap={20}
                        showNavigation={false}
                        showPagination={false}
                        breakpoints={{
                            0: { slidesPerView: 1.5 },   // Mobile: show 1 full + half
                            768: { slidesPerView: 3.5 }, // Tablet: 3 full + half
                            1200: { slidesPerView: 4.5 } // Desktop: 4 full + half
                        }}
                        imageStyle="rounded-circle border shadow-sm"
                    />
                </div>

            </div>
        </section>
    );
}
