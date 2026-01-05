import { Container, Row, Col } from "react-bootstrap";
import "../assets/style.css";
import CitiLogo from "../assets/citi.png"; // replace with your real image paths
import HSBCLogo from "../assets/hsbc.png";
import BlackRockLogo from "../assets/blackrock.png";

function PartnersSection() {
    return (
        <section className="partners-section">
            <Container>
                <Row className="align-items-center">
                    <Col md={3} className="text-md-start text-center mb-4 mb-md-0">
                        <h2 className="partners-title">Наши верни партнери</h2>a
                    </Col>

                    <Col md={9}>
                        <div className="partners-logos">
                            <img src={CitiLogo} alt="Citi" />
                            <img src={HSBCLogo} alt="HSBC" />
                            <img src={BlackRockLogo} alt="BlackRock" />
                        </div>
                    </Col>
                </Row>
                <hr className="partners-divider" />
            </Container>
        </section>
    );
}

export default PartnersSection;
