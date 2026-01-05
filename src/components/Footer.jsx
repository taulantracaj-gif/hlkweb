import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa"; 
import Logo from "../assets/logo_outline.svg";
import "../assets/style.css";

// === Footer Data ===
const footerData = {
    about: {
        logo: Logo,
        text: `Халк ОСИГУРУВАЊЕ АД Скопје е сеопфатен и економичен деловен субјект,
      кој што се занимава со неживотно осигурување. Друштвото е создадено
      за да ги задоволи вашите потреби и да овозможи сигурност.
      Ние сме секогаш покрај вас.`,
    },
    links: [
        { label: "ЗА НАС", url: "#" },
        { label: "КОНТАКТ", url: "#" },
        { label: "ПОНУДИ", url: "#" },
        { label: "НОВОСТИ", url: "#" },
    ],
    contact: {
        email: "info@halkinsurance.mk",
        phone: "+389 (2) 3 122 385",
    },
    socials: [
        { icon: <FaFacebookF />, url: "#" },
        { icon: <FaLinkedinIn />, url: "#" },
        { icon: <FaYoutube />, url: "#" },
    ],
    bottom: {
        copy: "Copyright © 2025 Халк ОСИГУРУВАЊЕ А.Д. Скопје.",
        contactCenter: "Контакт Центар (02) 155 66",
    },
};

// === Footer Component ===
function Footer() {
    const { about, links, contact, socials, bottom } = footerData;

    return (
        <footer className="footer-section">
            {/* Top */}
            <div className="footer-top">
                <Container>
                    <Row className="align-items-start">
                        {/* About */}
                        <Col md={4} className="footer-about mb-4 mb-md-0">
                            <img src={about.logo} alt="Company Logo" className="footer-logo mb-3" />
                            <p>{about.text}</p>
                        </Col>

                        {/* Links */}
                        <Col md={3} className="footer-links mb-4 mb-md-0">
                            <ul>
                                {links.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.url}>{link.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </Col>

                        {/* Contact + Social */}
                        <Col md={5} className="footer-contact">
                            <p>
                                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                            </p>
                            <p>
                                <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                            </p>

                            <div className="footer-social">
                                {socials.map((s, idx) => (
                                    <a key={idx} href={s.url} target="_blank" rel="noopener noreferrer">
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                <Container>
                    <Row>
                        <Col md={6} className="footer-copy">{bottom.copy}</Col>
                        <Col md={6} className="footer-center">{bottom.contactCenter}</Col>
                    </Row>
                </Container>
            </div>
        </footer>
    );
}

export default Footer;
