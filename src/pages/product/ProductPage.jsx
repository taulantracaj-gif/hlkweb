import { Container, Row, Col, Nav, Button } from "react-bootstrap";
import { useParams, useSearchParams } from "react-router-dom";
import { getCategoryById } from '../../api/pageApi';
import { useEffect, useState, lazy, Suspense } from 'react';

import "../../assets/style.css";
import HeroBanner from "../../assets/singlepage-banner.jpg"; 

// ======= HERO DATA =======
const heroData = {
    title: "Осигурување имот",
    subtitle: "Местото во кое градиме иднина и продужуваме спомени",
    image: HeroBanner
};

function ProductPage() {

    function DynamicFaIcon({ iconName }) {
        const IconComponent = lazy(() =>import("react-icons/fa").then(mod => ({ default: mod[iconName] })) );

        return (
            <Suspense fallback={<span>⏳</span>}>
                <IconComponent />
            </Suspense>
        );
    }

    const [searchParams] = useSearchParams();
    const { id } = useParams();
    const activity = searchParams.get("activity");

    const [showHtml, setShowHtml] = useState('');
    const [links, setLinks] = useState([]);
    const [data, setProductState] = useState([]);

    const handleLinkClick = (e, index) => {
        const content = data?.links?.[index]?.pageContents?.[0];
        const html = content?.description || '<p>No content</p>';

        let temp_links = content?.links.sort((a, b) => a.title.localeCompare(b.title));
        setLinks(temp_links);
        setShowHtml(html);
    };

    useEffect(() => {
        getCategoryById(id)
            .then((data) => {
                data?.links.sort((a, b) => a.title.localeCompare(b.title));

                let index_s = data?.links?.findIndex(x => x.id?.toLowerCase().trim() === activity?.toLowerCase().trim());
                index_s = index_s === -1 ? 0 : index_s;

                let content = data?.links?.[index_s].pageContents?.[0];

                const initialHtml = content?.description || '<p>No content</p>';
                let temp_links = content?.links.sort((a, b) => a.title.localeCompare(b.title));

                let service_links = data?.links.sort((a, b) => a.title.localeCompare(b.title));

                setLinks(temp_links);
                setShowHtml(initialHtml);
                setProductState(data);
            })
            .catch((err) => {
                console.error("Error loading data:", err);
            });
    }, [id]); 

    return (
        <section className="single-page">
            {/* ===== HERO BANNER ===== */}
            <div className="single-banner position-relative">
                <img src={heroData.image} alt={data?.title} className="banner-img" />
                <div className="banner-overlay">
                    <Container>
                        <Row className="align-items-center">
                            <Col md={8}>
                                <h1 className="banner-title">{data?.title}</h1>
                                <p className="banner-subtitle">{data?.description}</p>
                            </Col>
                            <Col md={4} className="text-md-end mt-3 mt-md-0">
                                <div className="hero-buttons">
                                    {links?.map((btn, idx) => (
                                        <Button
                                            key={idx}
                                            href={btn.url}
                                            variant="primary"
                                            className="hero-btn d-flex align-items-center justify-content-center mb-2">
                                            <DynamicFaIcon iconName={btn.icon} />
                                            <span>{btn.title}</span>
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
                                {data?.links?.map((link, index) => (
                                    <Nav.Link
                                        key={index}
                                        href={`#${index}`}
                                        className="sidebar-link"
                                        onClick={() => handleLinkClick(link, index)}
                                    >
                                        {link.title} →
                                    </Nav.Link>

                                ))}
                            </Nav>
                        </div>
                    </Col>

                    {/* Right Content */}
                    <Col md={8}>
                        {<div
                            key={showHtml.length} dangerouslySetInnerHTML={{ __html: showHtml }} />}
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default ProductPage;
