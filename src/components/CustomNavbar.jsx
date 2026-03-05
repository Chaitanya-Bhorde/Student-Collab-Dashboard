 import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Search } from 'lucide-react';

export default function CustomNavbar() {
  return (
    <Navbar expand="lg" className="navbar-custom sticky-top shadow-sm">
      <Container fluid className="px-lg-5">
        <Navbar.Brand href="#" className="d-flex align-items-center me-0">
          <div style={{
            background: 'linear-gradient(135deg, #6366f1, #fbbf24)',
            width: '32px', height: '32px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginRight: '10px'
          }}>
             <div style={{width: '60%', height: '60%', border: '2px solid white', borderRadius: '50%'}}></div>
          </div>
          <span className="logo-text fw-bold">Student Collab</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-main" />

        <Navbar.Collapse id="navbar-main">
          
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#" className="nav-link-custom active">Home</Nav.Link>
            <Nav.Link href="#" className="nav-link-custom">Projects</Nav.Link>
            <Nav.Link href="#" className="nav-link-custom">Challenges</Nav.Link>
            <Nav.Link href="#" className="nav-link-custom">Leaderboard</Nav.Link>
            <Nav.Link href="#" className="nav-link-custom">Community</Nav.Link>

            
            <div className="search-bar-wrapper mx-3">
              <Search size={16} className="text-muted me-2" />
              <input 
                type="text" 
                placeholder="search projects" 
                className="search-field" 
              />
            </div>

            <a href="#" className="login-link me-3">Login</a>
            <button className="get-started-btn">Get Started</button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}