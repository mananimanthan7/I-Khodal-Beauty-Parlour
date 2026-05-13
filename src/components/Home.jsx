import Hero from './Hero';
import ServiceTree from './ServiceTree';
import WhyChooseUs from './WhyChooseUs';
import Gallery from './Gallery';
import TestimonialSlider from './TestimonialSlider';
import ServicePreview from './ServicePreview';

const Home = () => {
    return (
        <>
            <Hero />
            <ServiceTree />
            <ServicePreview />
            <WhyChooseUs />
            <Gallery />
            <TestimonialSlider />
        </>
    );
};

export default Home;
