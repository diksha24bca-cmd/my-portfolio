import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaWhatsapp, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

function Profile() {
  const handleWhatsAppClick = () => {
    alert("WhatsApp Number: 9923604060");
  };

  return (
    <Container className="text-center profile-container">
      <Row className="align-items-center">
        <Col md={4}>
          {/* ✅ Correct image reference */}
          <img src="/profile.jpg" alt="Diksha Ghase" className="profile-img" />

          {/* Social Icons */}
          <div className="d-flex justify-content-center gap-4 mt-4 social-icons">
            <FaWhatsapp
              size={30}
              color="#25D366"
              style={{ cursor: "pointer" }}
              onClick={handleWhatsAppClick}
            />
            <FaTwitter
              size={30}
              color="#1DA1F2"
              style={{ cursor: "pointer" }}
              onClick={() => window.open("#", "_blank")}
            />
            <FaLinkedin
              size={30}
              color="#0077B5"
              style={{ cursor: "pointer" }}
              onClick={() => window.open("#", "_blank")}
            />
            <FaInstagram
              size={30}
              color="#E1306C"
              style={{ cursor: "pointer" }}
              onClick={() => window.open("#", "_blank")}
            />
          </div>
        </Col>

        <Col md={8}>
          <h1 className="profile-name">Diksha Hiraman Ghase</h1>
          <h4 className="text-muted">Web Developer</h4>
          <p className="mt-3 lead">
            Hello! I am Diksha, a passionate web developer skilled in SQL,
            Python, and web technologies. I enjoy solving problems, learning new
            tools, and building interactive applications.
          </p>
          <div className="profile-buttons mt-4">
            <Button variant="primary" size="lg" href="/portfolio">
              View Portfolio
            </Button>
            <Button
              variant="outline-dark"
              size="lg"
              className="ms-3"
              href="/resume.pdf"
              download
            >
              Download Resume
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Profile;
