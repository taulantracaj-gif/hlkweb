import { Navbar, Nav, Container, NavDropdown, Row, Col } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import mylogo from "../assets/logo_main.svg";

function Header() {
    return (
        <>
            {/* 🔹 Top header section */}
            <section className="top-header">
                <Container>
                    <Row className="justify-content-between align-items-center">
                        <Col lg={4}>
                            <ul className="list-unstyled d-flex gap-3 m-0">
                                <li>+389 (0)2 3296 330</li>
                                <li>Контакт</li>
                                <li>Мапа</li>
                            </ul>
                        </Col>
                        <Col lg={3} className="text-end">
                            <ul className="list-unstyled d-flex justify-content-end gap-3 m-0">
                                <li>MK</li>
                                <li>SQ</li>
                                <li>EN</li>
                                <li>TR</li>
                            </ul>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* 🔹 Navbar section */}
            <Navbar bg="light" expand="lg" sticky="top">
                <Container>
                    <Navbar.Brand as={NavLink} to="/">
                        <img
                            src={mylogo}
                            alt="MyWeb Logo"
                            width="240"
                            className="d-inline-block align-top"
                        />
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            <Nav.Link as={NavLink} to="/" end>
                                Дома
                            </Nav.Link>
                            <Nav.Link as={NavLink} to="/singlepage">
                                Посебна страна
                            </Nav.Link>
                            <Nav.Link href="#contact">Контакт</Nav.Link>

                            <NavDropdown title="За Нас" id="aboutus-dropdown">
                                <NavDropdown.Item as={NavLink} to="/aboutus/aboutus">
                                    За Нас
                                </NavDropdown.Item>
                                <NavDropdown.Item as={NavLink} to="/career">
                                    Кариера
                                </NavDropdown.Item>
                                <NavDropdown.Item as={NavLink} to="/aboutus/strategy">
                                    Стратегија
                                </NavDropdown.Item>
                                <NavDropdown.Item as={NavLink} to="/aboutus/Corporate">
                                    Корпоративно управување
                                </NavDropdown.Item>
                            </NavDropdown>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    );
}

export default Header;
