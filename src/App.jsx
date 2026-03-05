 import React from 'react';
import { Row, Col, Container, Button } from 'react-bootstrap';
import CustomNavbar from './components/CustomNavbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import TrendingProjects from './components/TrendingProjects';
import './App.css';

const leaderboard = [
  { rank: 1, name: "Emma J.", pts: "3450 pts", img: "https://i.pravatar.cc/100?u=1", progress: 85 },
  { rank: 2, name: "Rahul M.", pts: "3200 pts", img: "https://i.pravatar.cc/100?u=2", progress: 75 },
  { rank: 3, name: "Priya S.", pts: "2800 pts", img: "https://i.pravatar.cc/100?u=3", progress: 65 },
  { rank: 4, name: "Web K.", pts: "6200 pts", img: "https://i.pravatar.cc/100?u=4", progress: 95 }
];

export default function App() {
  return (
    <div className="main-app-container bg-white">
      <CustomNavbar />
      <Hero />
      
      <div className="main-content-wrapper py-5">
        <Row className="g-0 px-5 align-items-stretch">
          
          
          <Col lg={9} className="pe-4 d-flex flex-column">
            <div className="stats-position-fix">
              <StatsBar />
            </div>
            <div className="flex-grow-1 mt-3">
              <TrendingProjects />
            </div>
          </Col>

        
          <Col lg={3} className="d-flex">
            <div className="leaderboard-vertical-card lb-upward-shift d-flex flex-column w-100">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0" style={{ fontSize: '1.4rem' }}>Leaderboard</h5>
                <span className="filter-bubble">This Week</span>
              </div>
              
              <div className="lb-list flex-grow-1">
                {leaderboard.map((u) => (
                  <div key={u.rank} className="lb-item-container py-3 border-bottom-fade">
                    <div className="d-flex align-items-center gap-3">
                      <span className={`rk-idx ${u.rank <= 3 ? 'rk-highlight' : ''}`}>{u.rank}</span>
                      <img src={u.img} className="rounded-circle lb-avatar" alt="user" />
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between">
                          <span className="fw-bold lb-name">{u.name}</span>
                          <span className="fw-bold lb-pts">{u.pts}</span>
                        </div>
                        <div className="lb-progress-bar mt-1">
                          <div className="lb-progress-fill" style={{ width: `${u.progress}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-auto pt-4">
                <Button variant="outline-dark" className="w-100 lb-view-all-btn">
                  View Full Leaderboard
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      
      <div className="process-footer-container">
        <Container fluid className="px-5">
          <div className="d-flex justify-content-between align-items-center py-4">
            
            <div className="process-step">
              <div className="step-icon-wrapper yellow-bg">👤</div>
              <span className="step-text">Join Projects</span>
              <div className="step-divider-line">
                 <span className="double-arrow">»</span>
              </div>
            </div>

            <div className="process-step">
              <div className="step-icon-wrapper green-bg">C</div>
              <span className="step-text">Contribute Tasks</span>
              <div className="step-divider-line">
                 <span className="double-arrow">»</span>
              </div>
            </div>

            <div className="process-step">
              <div className="step-icon-wrapper orange-bg">🔥</div>
              <span className="step-text">Earn Points</span>
              <div className="step-divider-line">
                 <span className="double-arrow">»</span>
              </div>
            </div>

            <div className="process-step no-line">
              <div className="step-icon-wrapper red-bg">✓</div>
              <span className="step-text">Unlock Badges</span>
              <span className="double-arrow-end">»</span>
            </div>

          </div>
        </Container>
      </div>
    </div>
  );
}