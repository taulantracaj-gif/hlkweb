import { Container, Row, Col, Card, Button, Table } from "react-bootstrap";
import { useParams } from "react-router-dom";

import "../../assets/style.css";

import HeroBanner from "../../assets/singlepage-banner.jpg";
import OrganisationSchema from "../../assets/resource/organisation_schema.png";
import AboutImage from "../../assets/aboutpage.png";
import { FaFileAlt, FaExclamationTriangle, FaListAlt, FaStar, FaShieldAlt, FaChartLine } from "react-icons/fa";

// ========== DATA STRUCTURE ==========

function AboutUsPage() {

    const { id } = useParams();
    let content = [];
    let organisation = '';
    let schema_img = '';

    // ===== HERO DATA =====
    const heroData = {
        title: "За нас",
        subtitle: "Осигурување со доверба и сигурност",
        image: HeroBanner,
        buttons: [
            { icon: <FaFileAlt />, text: "ПОНУДА", link: "#" },
            { icon: <FaExclamationTriangle />, text: "ПРИЈАВИ ШТЕТА", link: "#" },
            { icon: <FaListAlt />, text: "УСЛОВИ", link: "#" },
        ],
    };

    // ===== DYNAMIC HERO TITLE & SUBTITLE =====
    if (id === 'aboutus') {
        heroData.title = "За нас";
        heroData.subtitle = "Тука можете да читате повеќе за нас";
    } else if (id === 'strategy') {
        heroData.title = "Стратегија";
        heroData.subtitle = "Тука можете да читате повеќе за нашата стратегија";
    } else if (id === 'Corporate') {
        heroData.title = "Корпоративно управување";
        heroData.subtitle = "Тука можете да читате повеќе за нашата корпоративно управување";
    }

    // ===== ABOUT US PAGE =====
    if (id === 'aboutus') {
        content = [
            {
                title: "За нас",
                paragraph: `Халк Осигурување АД Скопје е компанија за неживотно осигурување која обезбедува современи и сигурни осигурителни решенија за физички и правни лица. Нашата примарна цел е да понудиме стабилност, доверба и поддршка преку квалитетни производи и услуги, создавајќи долгорочна вредност за клиентите, акционерот и вработените.`,
            },
            {
                title: "Историја",
                paragraph: `Халк Осигурување АД Скопје е основана во 2007 година и повеќе од една деценија ја гради и зацврстува својата позиција на пазарот на неживотно осигурување во Северна Македонија. Од 2019 година компанијата работи во состав на Халк Групацијата, што претставува значајна основа за понатамошен развој и стабилност во работењето. Делуваме преку Дирекција во Скопје и мрежа од над 30 филијали низ државата, со тим од над 140 професионалци посветени сме на обезбедување сигурни, квалитетни и навремени услуги. Нашата посветеност кон клиентите е суштински дел од корпоративната култура и претставува двигател на секој аспект од нашето работење.`,
            }
        ];
    }

    // ===== STRATEGY PAGE =====
    else if (id === "strategy") {
        content = [
            {
                icon: <FaShieldAlt />,
                title: "Визија",
                paragraph: `Да бидеме водечка компанија за неживотно осигурување во Северна Македонија, препознатлива по сигурноста, иновативноста и квалитетот на услугата. Преку одржлив раст и развој, создадаваме долгорочна вредност за клиентите, акционерот и заедницата.`,
            },
            {
                icon: <FaStar />,
                title: "Мисија",
                paragraph: `Нашата мисија е да обезбедиме сигурни и современи осигурителни решенија кои ги штитат интересите на физичките и правните лица. Се стремиме кон висок степен на задоволство на клиентите, вработените и акционерите, водејќи се од принципите на одговорност, доверливост и квалитет.`,
            },
            {
                icon: <FaChartLine />,
                title: "Стратегија",
                paragraph: `Нашата стратегија е насочена кон развој на прилагодени осигурителни производи со фокус на физички лица и мали и средни претпријатија. Преку ефикасни процеси и сигурни системи обезбедуваме квалитетна услуга и брзо решавање на штети.`,
            }
        ];

        // Card grid layout for strategy
        organisation = (
            <div className="strategy-wrapper mt-5">
                <div className="row g-4 mb-5">
                    {content.map((item, idx) => (
                        <div className="col-md-6 mb-4" key={idx}>
                            <div className="strategy-card d-flex align-items-start p-4 rounded shadow-sm h-100">
                                <div className="strategy-icon me-3">{item.icon}</div>
                                <div>
                                    <h2 className="strategy-title">{item.title}</h2>
                                    <p className="strategy-text">{item.paragraph}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // ===== CORPORATE PAGE =====
    else if (id === "Corporate") {
        content = [
            {
                title: "Корпоративно управување",
                paragraph: `Халк Осигурување АД Скопје го спроведува корпоративното управување во целост во согласност со законските прописи на Република Северна Македонија. Управувањето е организирано преку двостепен систем, каде што Управниот одбор брои три членови, а Надзорниот одбор е составен од шест членови, обезбедувајќи јасна распределба на надлежностите и контролните функции.`,
            }
        ];

        organisation = (
            <div className="organisation-wrapper mt-5">
                <div className="row g-4">
                    <div className="col-md-6">
                        <div className="org-card shadow-sm p-4 rounded h-100">
                            <h3 className="org-title mb-3">Управен одбор</h3>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">Г.дин. Ило Ристовски – Претседател</li>
                                <li className="list-group-item">Г.ѓа Селин Шакарер – Член</li>
                                <li className="list-group-item">Г.дин. Игор Доневски – Член</li>
                            </ul>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="org-card shadow-sm p-4 rounded h-100">
                            <h3 className="org-title mb-3">Надзорен одбор</h3>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">Г.дин. Џунејт Ејин – Претседател</li>
                                <li className="list-group-item">Г.дин. Ибрахим Окан Чаглар – Член</li>
                                <li className="list-group-item">Г.дин. Садеттин Јилмаз – Член</li>
                                <li className="list-group-item">Г.ѓа Дерја Хамза Сефери – Член</li>
                                <li className="list-group-item">Г.дин. Мехмер Танриверди – независен член</li>
                                <li className="list-group-item">Г.дин. Халил Ибрахим Јилдиз – независен член</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        );

        schema_img = (
            <div className="schema text-center mt-5">
                <h2 className="section-title mb-4">Организациона шема</h2>
                <div className="schema-img-container shadow-sm rounded p-5">
                    <img
                        src={OrganisationSchema}
                        alt="Организациона шема"
                        className="img-fluid rounded"
                    />
                </div>
            </div>
        );
    }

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
                        </Row>
                    </Container>
                </div>
            </div>

            {/* ===== PAGE CONTENT ===== */}
            {id === 'aboutus' ? (
                <>
                    <Container className="my-5">
                        <Row className="align-items-center">
                            <Col md={5}>
                                <img
                                    src={AboutImage}
                                    alt="About Us"
                                    className="img-fluid rounded"
                                />
                            </Col>
                            <Col md={6}>
                                <h2 className="section-title">{content[0].title}</h2>
                                <p className="section-description">{content[0].paragraph}</p>
                            </Col>
                        </Row>
                    </Container>

                    <section className="mt-5 bg-light py-5">
                        <Container>
                            <Row>
                                <Col md={8} className="mx-auto text-center">
                                    <h1 className="section-title mb-4">{content[1].title}</h1>
                                    <p className="section-description">{content[1].paragraph}</p>
                                </Col>
                            </Row>
                        </Container>
                    </section>
                </>
            ) : (
                <Container>
                    {id === "strategy" ? (
                        organisation
                    ) : (
                        <>
                            {content.map((s, idx) => (
                                <Row className="mt-5" key={idx}>
                                    <Col>
                                        <h1 className="section-title">{s.title}</h1>
                                        <p className="section-description">{s.paragraph}</p>
                                    </Col>
                                </Row>
                            ))}
                            <Row className="mt-5">
                                <Col>{organisation}</Col>
                            </Row>
                            <Row className="mt-5">
                                <Col>{schema_img}</Col>
                            </Row>
                        </>
                    )}
                </Container>
            )}
        </section>
    );
}

export default AboutUsPage;
