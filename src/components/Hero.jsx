import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Container, Row, Col, Button } from "react-bootstrap";

import heroImg1 from "../assets/hero1.jpg";
import heroImg2 from "../assets/hero2.jpg";
import heroImg3 from "../assets/hero3.jpg";

const heroSlides = [
    {
        image: heroImg1,
        title: "Гарантираме врвна осигурителна услуга",
        desc: "Нашата компанија им помага на поединци и бизниси да управуваат со ризици и да ја заштитат финансиската сигурност.",
        button: "Барај понуда",
    },
    {
        image: heroImg2,
        title: "Сигурност за секој момент",
        desc: "Осигурување што ви овозможува мир и доверба во секој чекор од животот.",
        button: "Дознај повеќе",
    },
    {
        image: heroImg3,
        title: "Вашиот партнер во осигурувањето",
        desc: "Ние сме тука за да ви помогнеме да ги заштитите вашите најважни вредности.",
        button: "Контактирајте не",
    },
];

function Hero() {
    return (
        <section className="hero-section">
            <Swiper
                modules={[Autoplay, EffectFade, Pagination, Navigation]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                pagination={{ clickable: true }}
                navigation={true}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop
            >
                {heroSlides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="hero-slide d-flex align-items-center"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            <div className="overlay"></div>
                            <Container>
                                <Row className="align-items-center">
                                    <Col md={7} className="content text-start">
                                        <h1 className="fw-bold text-white mb-4">{slide.title}</h1>
                                        <p className="text-white-50 mb-4">{slide.desc}</p>
                                        <Button variant="light">{slide.button}</Button>
                                    </Col>
                                </Row>
                            </Container>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default Hero;
