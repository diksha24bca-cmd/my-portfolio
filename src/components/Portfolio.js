import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaPython, FaJava, FaNetworkWired } from "react-icons/fa";

function Portfolio() {
  const projects = [
    {
      title: "Python Game 🎮",
      description: "A simple Python-based game demonstrating logic, loops, and interactivity.",
      icon: <FaPython size={40} color="#3776AB" />,
      link: "#", // replace with GitHub link if available
    },
    {
      title: "Java Game ☕",
      description: "A game project built in Java showcasing OOP concepts and GUI handling.",
      icon: <FaJava size={40} color="#f89820" />,
      link: "#",
    },
    {
      title: "Computer Networking 🌐",
      description: "A networking project demonstrating client-server communication and packet transfer.",
      icon: <FaNetworkWired size={40} color="#0077b6" />,
      link: "#",
    },
    {
      title: "DBMS Project 📊",
      description: "A database management project using SQL for handling event registrations.",
      icon: <span style={{ fontSize: "2rem" }}>🗄️</span>,
      link: "#",
    },
    {
      title: "FS Practical App 🚀",
      description: "A full-stack practical application deployed online.",
      icon: <span style={{ fontSize: "2rem" }}>💻</span>,
      link: "https://bagify-olive.vercel.app", // ✅ Your provided link
    },
  ];

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">My Projects</h2>
      <Row>
        {projects.map((project, index) => (
          <Col md={6} lg={4} key={index} className="mb-4">
            <Card className="project-card text-center p-3">
              <div className="mb-3">{project.icon}</div>
              <Card.Body>
                <Card.Title>{project.title}</Card.Title>
                <Card.Text>{project.description}</Card.Text>
                <Button
                  variant="primary"
                  href={project.link}
                  target="_blank"
                  disabled={project.link === "#"}
                >
                  View Project
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Portfolio;
