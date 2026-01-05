import { Container, Row, Col, Button, Form } from "react-bootstrap";
import "../../assets/style.css";

import HeroBanner from "../../assets/singlepage-banner.jpg";
import TeamImage from "../../assets/career-team.jpg"; // <-- add your image here

function Career() {

    // ===== HERO DATA =====
    const heroData = {
        title: "Кариера",
        subtitle: "Изгради ја својата иднина со Халк Осигурување",
        image: HeroBanner,
    };

    return (
        <section className="career-page">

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
                        </Row>
                    </Container>
                </div>
            </div>

            {/* ===== INTRO SECTION ===== */}
            <Container className="my-5">
                <Row className="justify-content-center">
                    <Col md={10}>
                        <div className="career-intro text-center mb-5">
                            <h2 className="section-title mb-3">Работи со нас</h2>
                            <p className="section-description lead text-muted">
                                Во Халк Осигурување, луѓето се нашата најголема вредност. Вложуваме во развој, знаење и успех.
                                Нашата цел е да создадеме стабилна и модерна работна средина, заснована на иновации,
                                доверба и тимска поддршка.
                            </p>
                        </div>
                    </Col>
                </Row>

                {/* ===== COMPANY VALUES ===== */}
                <Row className="text-center g-4 career-values">
                    <Col md={3} sm={6}>
                        <div className="value-card p-4 rounded shadow-sm h-100">
                            <div className="value-icon mb-3">💡</div>
                            <h5 className="fw-bold mb-2">Развој</h5>
                            <p>Континуирано учење и професионално напредување.</p>
                        </div>
                    </Col>
                    <Col md={3} sm={6}>
                        <div className="value-card p-4 rounded shadow-sm h-100">
                            <div className="value-icon mb-3">🤝</div>
                            <h5 className="fw-bold mb-2">Тимска работа</h5>
                            <p>Култура заснована на доверба, комуникација и заеднички успеси.</p>
                        </div>
                    </Col>
                    <Col md={3} sm={6}>
                        <div className="value-card p-4 rounded shadow-sm h-100">
                            <div className="value-icon mb-3">🚀</div>
                            <h5 className="fw-bold mb-2">Иновативност</h5>
                            <p>Поддршка на нови идеи и решенија кои прават разлика.</p>
                        </div>
                    </Col>
                    <Col md={3} sm={6}>
                        <div className="value-card p-4 rounded shadow-sm h-100">
                            <div className="value-icon mb-3">⚖️</div>
                            <h5 className="fw-bold mb-2">Одговорност</h5>
                            <p>Професионализам, почит и интегритет во секој чекор.</p>
                        </div>
                    </Col>
                </Row>

                <section className="my-5 text-center">
                    <Container>
                        <Row className="justify-content-center">
                            <Col md={8}>
                                <img
                                    src={TeamImage}
                                    alt="Our Team"
                                    className="img-fluid rounded"
                                />
                                <p className="mt-3 text-muted">
                                    Тимот на Халк Осигурување – обединети во вредности, визија и успех.
                                </p>
                            </Col>
                        </Row>
                    </Container>
                </section>

                {/* ===== EXPECTATIONS ===== */}
                <Row className="mt-5">
                    <Col md={10} className="mx-auto text-center">
                        <h3 className="section-title mb-3">Што очекуваме од кандидатите?</h3>
                        <ul className="career-list list-unstyled text-start d-inline-block text-muted">
                            <li>✔️ Подготвеност за учење и развој</li>
                            <li>✔️ Професионален и одговорен однос кон работата</li>
                            <li>✔️ Проактивност и желба за постигнување резултати</li>
                            <li>✔️ Почитување на тимската култура и корпоративните вредности</li>
                        </ul>
                        <p className="text-center mt-4">
                            Ако се препознавате во овие вредности — аплицирајте и станете дел од нашата приказна.
                        </p>
                    </Col>
                </Row>



                {/* ===== APPLICATION FORM ===== */}
                <section className="career-form-section mt-5 p-5 rounded shadow-sm bg-light">
                    <Container>
                        <Row>
                            <Col md={8} className="mx-auto">
                                <h3 className="text-center mb-4 fw-bold text-primary">Аплицирај за работа</h3>
                                <Form>
                                    <Row className="mb-3">
                                        <Col md={6}>
                                            <Form.Group controlId="formName">
                                                <Form.Label>Име и презиме</Form.Label>
                                                <Form.Control type="text" placeholder="Внесете го вашето име" required />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group controlId="formEmail">
                                                <Form.Label>Е-маил адреса</Form.Label>
                                                <Form.Control type="email" placeholder="example@email.com" required />
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Row className="mb-3">
                                        <Col md={6}>
                                            <Form.Group controlId="formPhone">
                                                <Form.Label>Телефон</Form.Label>
                                                <Form.Control type="text" placeholder="+389 7X XXX XXX" />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group controlId="formPosition">
                                                <Form.Label>Работна позиција</Form.Label>
                                                <Form.Control type="text" placeholder="Позиција за која аплицирате" />
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Form.Group className="mb-3" controlId="formMessage">
                                        <Form.Label>Порака</Form.Label>
                                        <Form.Control as="textarea" rows={4} placeholder="Кажете ни нешто повеќе за себе..." />
                                    </Form.Group>

                                    <Form.Group className="mb-4" controlId="formFile">
                                        <Form.Label>Прикачете го вашето CV (PDF/DOC)</Form.Label>
                                        <Form.Control type="file" />
                                    </Form.Group>

                                    <div className="text-center">
                                        <Button variant="primary" size="lg" className="px-5 rounded-pill">
                                            Испрати апликација
                                        </Button>
                                    </div>
                                </Form>
                            </Col>
                        </Row>
                    </Container>
                </section>



                {/* ===== LEGAL / INFO SECTION ===== */}
                <section className="mt-5 py-5">
                    <Container>
                        <Row className="justify-content-center text-center">
                            <Col md={10}>
                                <h4 className="legal-title mb-4">
                                    <i className="bi bi-shield-check me-2"></i> Општи правила за пријавување
                                </h4>

                                <div className="legal-box mx-auto p-4 rounded shadow-sm bg-white">
                                    <p className="legal-text mb-3">
                                        <strong>📧 Испратете ја вашата биографија:</strong><br />
                                        <a href="mailto:jobs@halkinsurance.mk" className="legal-link">
                                            jobs@halkinsurance.mk
                                        </a>
                                    </p>

                                    <hr className="my-3" />

                                    <p className="legal-text mb-3">
                                        Со испраќањето на биографијата, давате согласност вашите лични податоци да се обработуваат
                                        <strong> само за потребите на процесот на селекција</strong> и да бидат заштитени согласно со законските прописи.
                                    </p>

                                    <p className="legal-text">
                                        📝 Може да ја повлечете согласноста во секое време со испраќање барање на:<br />
                                        <a href="mailto:info@halkinsurance.mk" className="legal-link">
                                            info@halkinsurance.mk
                                        </a>
                                    </p>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>
            </Container>
        </section>
    );
}

export default Career;
