import { Container, Row, Col, Card, Button } from "react-bootstrap";
import CarImage from "../assets/car.png";
import HomeImage from "../assets/home.png";
import OfficeImage from "../assets/office.png";
import "../assets/style.css";

const insuranceData = [
    {
        title: "Автомобилска одговорност",
        desc: "Осигурувањето од автомобилска одговорност претставува законски задолжителна обврска пред вклучување на возилото во сообраќај, односно потребно е да ја поседувате при регистрација на возилото.",
        image: CarImage,
    },
    {
        title: "Осигурување на домаќинство",
        desc: "Осигурувањето на домаќинството е една од најважните полиси кои би требало да ги обезбедиме. Законот не го обврзува, но квалитетното осигурување на домаќинството едноставно е умна и логична работа.",
        image: HomeImage,
    },
    {
        title: "Професионална одговорност",
        desc: "Зошто ни е потребно ова осигурување? Заради законски задолжителна обврска и Ваше обезбедување и заштита во случај на граѓанска парница која е покрената од страна на Ваш клиент поради професионална грешка или материјална штета.",
        image: OfficeImage,
    },
];

function InsuranceSection() {
    return (
        <section className="insurance-section">
            <Container>
                <div className="insurance-header text-center mb-5">
                    <h2>Секогаш тука за вашата сигурност и заштита</h2>
                </div>
                <Row className="pt-5">
                    {insuranceData.map((item, idx) => {
                        const borderColors = ["border-gold", "border-blue", "border-orange"];
                        return (
                            <Col key={idx} md={4} className="mb-4">
                                <Card className={`insurance-card h-100 ${borderColors[idx % 3]}`}>
                                    <Card.Img
                                        variant="top"
                                        src={item.image}
                                        alt={item.title}
                                        className="insurance-card-img"
                                    />
                                    <Card.Body className="d-flex flex-column justify-content-between">
                                        <div>
                                            <Card.Title className="insurance-card-title">
                                                {item.title}
                                            </Card.Title>
                                            <Card.Text className="insurance-card-text">
                                                {item.desc}
                                            </Card.Text>
                                        </div>
                                        <Button variant="link" className="insurance-card-btn">
                                            ДОЗНАЈ ПОВЕЌЕ →
                                        </Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
}

export default InsuranceSection;
