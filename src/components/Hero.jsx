 import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { ShoppingBag } from 'lucide-react';
import heroImg from '../assets/hero-illustration.png';


export default function Hero() {
  return (
    <section className="hero-section-wrapper">
     
      <Container fluid className="px-0">
        <div className="hero-compact-box">
          <Row className="g-0 align-items-center">
            
            <Col lg={6} className="hero-content-side">
              <h1 className="hero-heading-main">
                Collaborate on Projects, <br />
                <span className="orange-text">Earn Points,</span> Build Skills!
              </h1>
              
              <p className="hero-subtext">
                Join teams, contribute, and level up together. <br />
                <span className="orange-bold">No Resumes</span>, Only Results!
              </p>

              <div className="d-flex flex-wrap gap-3">
                <button className="btn-explore-blue">
                  Explore Projects
                </button>
                <button className="btn-discord-white">
                  <ShoppingBag size={20} className="me-2 text-primary" />
                  Join Discord
                </button>
              </div>

              <div className="student-proof">
                <div className="avatar-group">
                  <img src="https://i.pravatar.cc/150?u=1" className="avatar-img" alt="u1" />
                  <img src="https://i.pravatar.cc/150?u=2" className="avatar-img" alt="u2" />
                  <img src="https://i.pravatar.cc/150?u=3" className="avatar-img" alt="u3" />
                  <img src="https://i.pravatar.cc/150?u=4" className="avatar-img" alt="u4" />
                </div>
                <span className="proof-text">
                  <span className="orange-count">10,000+</span> Students Joined
                </span>
              </div>
            </Col>

            <Col lg={6} className="hero-img-side d-none d-lg-flex">
              <img 
                src={heroImg} 
                alt="Hero Illustration" 
                className="hero-main-img" 
              />
            </Col>

          </Row>
        </div>
      </Container>
    </section>
  );
}