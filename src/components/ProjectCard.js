import React from "react";
import { Card, Button } from "react-bootstrap";

function ProjectCard({ title, description, type, domain, tech, link, icon }) {
  return (
    <Card className="mb-4 shadow-sm project-card h-100 text-center p-3">
      <div className="mb-3" style={{ fontSize: "3rem" }}>
        {icon}
      </div>
      <Card.Body>
        <Card.Title className="fw-bold">{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text><strong>Type:</strong> {type}</Card.Text>
        <Card.Text><strong>Domain:</strong> {domain}</Card.Text>
        <Card.Text><strong>Tech:</strong> {tech}</Card.Text>
        {link && (
          <Button variant="primary" href={link} target="_blank">
            View Project
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;
