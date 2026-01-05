import { Container, Row, Col, Nav, Button } from "react-bootstrap";
import "../assets/style.css";

import HeroBanner from "../assets/singlepage-banner.jpg";
import HouseImage from "../assets/house.jpg"; // example image
import { FaFileAlt, FaExclamationTriangle, FaListAlt } from "react-icons/fa";

// ======= HERO DATA =======
const heroData = {
    title: "Осигурување имот",
    subtitle: "Местото во кое градиме иднина и продужуваме спомени",
    image: HeroBanner,
    buttons: [
        { icon: <FaFileAlt />, text: "ПОНУДА", link: "#" },
        { icon: <FaExclamationTriangle />, text: "ПРИЈАВИ ШТЕТА", link: "#" },
        { icon: <FaListAlt />, text: "УСЛОВИ", link: "#" },
    ],
};

// ======= SIDEBAR LINKS =======
const sidebarLinks = [
    "Осигурување од пожар и други опасности",
    "Осигурување од провална кражба и разбивањето",
    "Осигурување на посеви и плодови",
    "Осигурување на машини од кршење",
    "Осигурување на објекти во градба",
    "Осигурување на објекти во монтажа",
    "Комбинирано осигурување на електронски сметачи и процесори",
    "Осигурување на стакло од кршење",
    "Осигурување на животни",
];

function SinglePage() {
    const activePage = "Осигурување од пожар и други опасности";

    return (
        <section className="single-page">
            {/* ===== HERO BANNER ===== */}
            <div className="single-banner position-relative">
                <img src={heroData.image} alt={heroData.title} className="banner-img" />
                <div className="banner-overlay">
                    <Container>
                        <Row className="align-items-center">
                            <Col md={8}>
                                <h1 className="banner-title">{heroData.title}</h1>
                                <p className="banner-subtitle">{heroData.subtitle}</p>
                            </Col>
                            <Col md={4} className="text-md-end mt-3 mt-md-0">
                                <div className="hero-buttons">
                                    {heroData.buttons.map((btn, idx) => (
                                        <Button
                                            key={idx}
                                            href={btn.link}
                                            variant="primary"
                                            className="hero-btn d-flex align-items-center justify-content-center mb-2">
                                            <span className="hero-btn-icon">{btn.icon}</span>
                                            <span>{btn.text}</span>
                                        </Button>
                                    ))}
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </div>
            </div>

            {/* ===== PAGE CONTENT ===== */}
            <Container className="my-5">
                <Row>
                    {/* Left Sidebar */}
                    <Col md={4} className="pe-5">
                        <div className="sidebar">
                            <h5 className="sidebar-title">Наши сервиси</h5>
                            <Nav className="flex-column">
                                {sidebarLinks.map((link, index) => (
                                    <Nav.Link
                                        key={index}
                                        href={`#${index}`}
                                        className="sidebar-link"
                                    >
                                        {link} →
                                    </Nav.Link>

                                ))}
                            </Nav>
                        </div>
                    </Col>

                    {/* Right Content */}
                    <Col md={8}>
                        <div className="content-section">
                            <h2 className="fw-bold">Некој наслов за семантик веб со хединг х2</h2>
                            <h3 className="fw-semibold">Некој наслов за семантик веб со хединг х3</h3>
                            <p>
                                Местото во кое градиме иднина и продуцираме спомени е нашиот ДОМ. Нашиот дом е инвестиција која за да ја создадеме потребни ни се средства, време и енергија. Со Халк Осигурување АД Скопје обезбедете го вашиот дом и вредностите во него со полиса за домакинско осигурување. Предмети на осигурување со полисата за осигурување се градежниот објект-стан/куќа, предмети на домаќинско- покуќнината, хартии од вредност,готовина, ументнички предмети, скапоцености, лични исправи, документи како и можност за осигурување на сончеви колектори и сателитски антени.
                            </p>
                            <img src={HouseImage} alt="Home" className="img-fluid rounded my-4" />
                            <p>
                                Со Халк Осигурување АД Скопје обезбедувате го вашиот дом и вредностите во него со полиса за домашинско осигурување...
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default SinglePage;
