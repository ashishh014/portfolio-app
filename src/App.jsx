import React, { useState } from "react";
import {
  Card,
  Table,
  Image,
  ListGroup,
  Button,
  Row,
  Col,
  Form,
} from "react-bootstrap";
import { Element, scroller } from "react-scroll";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const scrollToSection = (section) => {
    scroller.scrollTo(section, {
      smooth: true,
      duration: 700,
      offset: -50,
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        width: "100vw",
        overflowX: "hidden",
        padding: "20px 0",
      }}
    >
      {/* Navigation */}
      <div
        className="text-center mb-4 d-flex flex-wrap justify-content-center gap-2 sticky-top bg-light py-3 shadow-sm"
        style={{ width: "100vw", left: 0, zIndex: 1000 }}
      >
        {[
          "profile",
          "education",
          "projects",
          "skills",
          "certificates",
          "contact",
        ].map((section) => (
          <Button
            key={section}
            variant="dark"
            onClick={() => scrollToSection(section)}
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </Button>
        ))}
      </div>

      {/* Content Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 20px",
        }}
      >
        {/* Profile Section */}
        <Element name="profile">
          <div className="text-center mb-5">
            <Image
              src="WhatsApp Image 2025-09-18 at 19.05.50.jpeg"
              roundedCircle
              style={{
                width: "160px",
                height: "160px",
                border: "4px solid #000",
              }}
            />
            <h1 className="mt-3 fw-bold">Ashish Dhavale</h1>
            <p className="text-muted">
              TY Third Year Student, PCU <br />
              Enthusiastic Computer Science student with a strong foundation in
              programming, databases, and web development.
            </p>
            <p className="text-secondary">
              Email:{" "}
              <a href="mailto:ashishdhavale2006@gmail.com">
                ashishdhavale2006@gmail.com
              </a>{" "}
              | Phone: +91-8799940060
            </p>
          </div>
        </Element>

        {/* Education Section */}
        <Element name="education">
          <Card className="shadow-sm mb-4 border-0 rounded-4">
            <Card.Body>
              <Card.Title className="border-bottom pb-2 fw-bold fs-4">
                Education
              </Card.Title>
              <Table bordered hover responsive className="mt-3 text-center">
                <thead className="table-dark">
                  <tr>
                    <th>Institute</th>
                    <th>Standard</th>
                    <th>Percentage / CGPA</th>
                    <th>Year</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>PCU</td>
                    <td>B.Tech in CSE</td>
                    <td>8.0</td>
                    <td>2025</td>
                  </tr>
                  <tr>
                    <td>K.G Gupta</td>
                    <td>12th</td>
                    <td>80%</td>
                    <td>2023</td>
                  </tr>
                  <tr>
                    <td>Kamalnayan Bajaj School</td>
                    <td>10th</td>
                    <td>89%</td>
                    <td>2021</td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Element>

        {/* Projects Section */}
        <Element name="projects">
          <Card className="shadow-sm mb-4 border-0 rounded-4">
            <Card.Body>
              <Card.Title className="border-bottom pb-2 fw-bold fs-4">
                Projects
              </Card.Title>
              <ListGroup variant="flush" className="mt-3">
                <ListGroup.Item>
                  <b>Cloud Storage Service (Java + SQL):</b> Console & GUI-based
                  storage with admin features for user management.
                </ListGroup.Item>
                <ListGroup.Item>
                  <b>Little Lemon Restaurant Website:</b> Responsive restaurant
                  site built as part of the Meta Front-End Developer program.
                </ListGroup.Item>
                <ListGroup.Item>
                  <b>Distributed Database System (Java + SQL):</b> Query
                  optimization & distributed management ensuring efficiency.
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Element>

        {/* Skills Section */}
        <Element name="skills">
          <Card className="shadow-sm mb-4 border-0 rounded-4">
            <Card.Body>
              <Card.Title className="border-bottom pb-2 fw-bold fs-4">
                Skills
              </Card.Title>
              <Table bordered hover responsive className="mt-3 text-center">
                <thead className="table-dark">
                  <tr>
                    <th colSpan="3">Skills Overview</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>C++</td>
                    <td>Python</td>
                    <td>MySQL</td>
                  </tr>
                  <tr>
                    <td>JavaScript</td>
                    <td>DSA</td>
                    <td>DBMS</td>
                  </tr>
                  <tr>
                    <td>CSS</td>
                    <td>HTML</td>
                    <td>Bootstrap</td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Element>

        {/* Certificates Section with Images */}
        <Element name="certificates">
          <Card className="shadow-sm mb-4 border-0 rounded-4">
            <Card.Body>
              <Card.Title className="border-bottom pb-2 fw-bold fs-4">
                Certificates
              </Card.Title>
              <Row xs={1} sm={2} md={3} className="g-4 mt-3">
                {[
                  {
                    title: "Java Certification",
                    img: "/certificates/java.jpg",
                  },
                  {
                    title: "Python Certification",
                    img: "/certificates/python.jpg",
                  },
                  {
                    title: "SQL & DBMS Certification",
                    img: "/certificates/sql.jpg",
                  },
                  {
                    title: "Web Development",
                    img: "/certificates/web.jpg",
                  },
                  {
                    title: "Bootstrap Training",
                    img: "/certificates/bootstrap.jpg",
                  },
                ].map((cert, i) => (
                  <Col key={i}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Img
                        variant="top"
                        src={cert.img}
                        alt={cert.title}
                        style={{
                          height: "180px",
                          objectFit: "cover",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      />
                      <Card.Body>
                        <Card.Title className="text-center">
                          {cert.title}
                        </Card.Title>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Element>

        {/* Contact Me Form */}
        <Element name="contact">
          <Card className="shadow-sm mb-4 border-0 rounded-4">
            <Card.Body>
              <Card.Title className="border-bottom pb-2 fw-bold fs-4">
                Contact Me
              </Card.Title>
              {!submitted ? (
                <Form className="mt-3" onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="name">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="email">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="message">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      name="message"
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Button type="submit" variant="dark" className="w-100">
                    Send Message
                  </Button>
                </Form>
              ) : (
                <div className="text-center mt-4">
                  <h5>✅ Thank you for reaching out, {formData.name}!</h5>
                  <p>I’ll get back to you soon.</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Element>
      </div>
    </div>
  );
}

export default App;
