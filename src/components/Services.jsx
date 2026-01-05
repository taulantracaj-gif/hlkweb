import { Container, Row, Col, Card, Button, Tab, Nav } from "react-bootstrap";
import { getCategory } from '../api/pageApi';
import { useEffect, useState } from 'react';

function Services() {
    const [servicesTab1, setServicesTab1] = useState([]);
    const [servicesTab2, setServicesTab2] = useState([]);
    const [servicesTab3, setServicesTab3] = useState([]);

    useEffect(() => {
        getCategory()
            .then((data) => {

                const servicesTab1 = data.filter(obj => obj.tags.some(item => item.title === 'private'));
                const servicesTab2 = data.filter(obj => obj.tags.some(item => item.title === 'legal'));
                const servicesTab3 = data.filter(obj => obj.tags.some(item => item.title === 'online'));

                //const servicesTab1 = data.flatMap(obj => obj.tags.filter(item => item.title === 'private'));
                //const servicesTab2 = data.flatMap(obj => obj.tags.filter(item => item.title === 'private'));
                //const servicesTab3 = data.flatMap(obj => obj.tags.filter(item => item.title === 'private'));

                setServicesTab1(servicesTab1);
                setServicesTab2(servicesTab2);
                setServicesTab3(servicesTab3);
                //setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                //setLoading(false);
            });
    }, []);


    const renderServices = (serviceArray, colorSet) => (
        <Row>
            {serviceArray.map((s, idx) => (
                <Col md={4} className="mb-4" key={idx}>
                    <Card className={`h-100 border-0 shadow-sm service-card`}>
                        <Card.Body className="text-start">
                            <div className="mb-3">
                                <img src={s.icon} alt={s.title} style={{ width: "50px", height: "50px" }} />
                            </div>
                            <Card.Title as="h3" className="h4 text-center">{s.title}</Card.Title>
                            <Card.Text className="text-center">
                                {s.description?.length > 0 ? s.description : ""}
                            </Card.Text>

                            <Button variant="link" className="fw-semibold p-0 text-white text-decoration-none"
                                as="a"
                                href={`/product/${s.id}`}>
                                ДОЗНАЈ ПОВЕЌЕ →
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );

    return (
        <Container id="services">
            <Tab.Container defaultActiveKey="tab1">
                <Nav variant="tabs" className="mb-5 servicesTab">
                    <Nav.Item>
                        <Nav.Link eventKey="tab1">Физички лица</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="tab2">Правни лица</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="tab3">Онлајн продавница</Nav.Link>
                    </Nav.Item>
                </Nav>
                <Tab.Content>
                    <Tab.Pane eventKey="tab1">{renderServices(servicesTab1, ["blue", "orange"])}</Tab.Pane>
                    <Tab.Pane eventKey="tab2">{renderServices(servicesTab2, ["orange", "blue"])}</Tab.Pane>
                    <Tab.Pane eventKey="tab3">{renderServices(servicesTab3, ["blue", "yellow"])}</Tab.Pane>
                </Tab.Content>
            </Tab.Container>
        </Container>
    );
}

export default Services;
