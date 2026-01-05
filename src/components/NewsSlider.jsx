import { Container, Button } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../assets/style.css";
import NewsImage1 from "../assets/news1.png"; // Replace with your own images

const newsData = [
    {
        title: "ХАЛК ОСИГУРУВАЊЕ започна кампања под мотото „Сигурна во секој чекор“",
        desc: "Со новата кредитна картичка Visa Travel на Иншуранс АД Скопје добивате: • годишна услуга од Иншуранс Осигурување – Халк Асистенција на пат како и • патничко осигурување со покритие од 10 дена во важност од 365 дена (еднократно) – достапно само за корисникот на основната картичка.",
        image: NewsImage1,
    },
    {
        title: "Ново осигурување на домот со проширена заштита",
        desc: "Обезбедете ја вашата куќа и имот со новата полиса која нуди покритие за пожар, кражба и поплави.",
        image: NewsImage1,
    },
    {
        title: "Професионална одговорност со целосна правна поддршка",
        desc: "Заштитете ја вашата кариера со новата професионална полиса која ги покрива сите правни и материјални трошоци.",
        image: NewsImage1,
    },
];

function NewsSlider() {
    return (
        <section className="news-section">
            <Container>
                <h2 className="news-title text-center">Биди во тек со нашите новости</h2>

                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev",
                    }}
                    pagination={{ clickable: true }}
                    loop
                    spaceBetween={30}
                    slidesPerView={1}
                    className="news-swiper"
                >
                    {newsData.map((item, idx) => (
                        <SwiperSlide key={idx}>
                            <div className="news-card d-flex flex-wrap">
                                {/* Left side (text) */}
                                <div className="news-left">
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                    <Button variant="link" className="news-btn">
                                        ДОЗНАЈ ПОВЕЌЕ →
                                    </Button>
                                </div>

                                {/* Right side (image only) */}
                                <div className="news-right">
                                    <img src={item.image} alt={item.title} />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}

                    <div className="swiper-button-prev news-arrow">
                        <span>←</span>
                    </div>
                    <div className="swiper-button-next news-arrow">
                        <span>→</span>
                    </div>
                </Swiper>
            </Container>
        </section>
    );
}

export default NewsSlider;
