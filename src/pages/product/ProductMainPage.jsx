import { useParams } from "react-router-dom";
import { getProductById } from '../../api/pageApi';
import { useEffect, useState } from 'react';
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaExclamationTriangle, FaFileAlt, FaTag } from 'react-icons/fa';

import "../../assets/style.css";
import HeroBanner from "../../assets/singlepage-banner.jpg";

//import HeroBanner from "../../assets/singlepage-banner.jpg";
//import OrganisationSchema from "../../assets/resource/organisation_schema.png";

function isEmptyOrUndefined(obj) {
    return !obj || Object.keys(obj).length === 0;
}

function ProductMainPage() {

    const { id } = useParams();

    const [data, setProductState] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProductById(id)
            .then((data) => {
                setProductState(data);
                setLoading(false);

            })
            .catch((err) => {
                setError('Failed to load weather data');
                setLoading(false);
            });
    }, []);


    let showHtml = "";

    if (!isEmptyOrUndefined(data)) {
        showHtml = data.pageContents[0]?.description;
    }

    //console.log(htmlToShow);

    return (
        <section className="single-page">

            <Container>
                <div className="single-banner ">
                    <img src={HeroBanner} alt="Banner" className="banner-img" />
                </div>
            </Container>

            <Container>
                <Row className="align-items-start ">

                    <Col md={8} className="page-product">
                        {<div dangerouslySetInnerHTML={{ __html: showHtml }} />}
                    </Col>

                    <Col md={1} className="page-product">
                    </Col>
                    <Col md={3} className="product-cardview" >
                        <Card style={{ width: '12rem', margin: '1rem' }} >
                            <Card.Body className="text-center">
                                <FaTag size={36} color="#1e4a6a" />
                                <Card.Text style={{ color: '#1e4a6a' }}>Понуда</Card.Text>
                            </Card.Body>
                        </Card>
                        <Card style={{ width: '12rem', margin: '1rem' }}>
                            <Card.Body className="text-center">
                                <FaExclamationTriangle size={36} color="#1e4a6a" />
                                <Card.Text style={{ color: '#1e4a6a' }}>Пијави штета</Card.Text>
                            </Card.Body>
                        </Card>
                        <Card style={{ width: '12rem', margin: '1rem' }}>
                            <Card.Body className="text-center">
                                <FaFileAlt size={36} color="#1e4a6a" />
                                <Card.Text style={{ color: '#1e4a6a' }}>Улови</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>

                </Row>
                <hr className="partners-divider" />
            </Container>

        </section>
    );
}

export default ProductMainPage;
