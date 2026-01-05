import { Container, Row, Col, Button } from "react-bootstrap";
import AboutImage from "../assets/about.png"; // replace with your image path

// About text as a const like your services array
const aboutContent = [
    {
        title: "За нас",
        desc: "Скопје е ефикасен и економичен деловен субјект, кој што се занимава со неживотно осигурување. Друштвото е создадено за да ги задоволи вашите потреби и да овозможи сигурност."
    },
    {
        title: "",
        desc: "Стручноста на преку 100-те вработени се рефлектира низ услугите и осигурителните решенија прилагодени кон потребите на секој клиент, конкурентни, применливи, ефикасни и исплатливи. Негувајќи култура на доверба и успех, ние во ОСИГУРУВАЊЕ А.Д. Скопје секогаш сме им посветени на осигурените, унапредувајќи го угледот и растот на компанијата."
    }
];

function AboutUs() {
    return (
        <section style={{ backgroundColor: "#f1f1f1", padding: "80px 0" }}>
            <Container>
                <Row className="align-items-center">
                    {/* Left image only */}
                    <Col md={5} className="mb-4 mb-md-0">
                        <img height="500"
                            src={AboutImage}
                            alt="About Us"
                            className="rounded"
                        />
                    </Col>

                    {/* Right text content */}
                    <Col md={6}>
                        {aboutContent.map((item, idx) => (
                            <div key={idx}>
                                {item.title && <h2 className="mb-3">{item.title}</h2>}
                                <p>{item.desc}</p>
                            </div>
                        ))}
                        <Button variant="primary">Прочитај повеќе</Button>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default AboutUs;
