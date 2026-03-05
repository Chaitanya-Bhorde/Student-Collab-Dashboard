 import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { ChevronRight } from 'lucide-react';



import aiImg from '../assets/ai-robot.png';
import greenImg from '../assets/leaf.png';
import blockImg from '../assets/blockchain.png';
import robotImg from '../assets/robot-arm.png';

const projects = [
  { id: 1, title: "AI Chatbot", para: "Build an intelligent assistant", tag: "Tech", pts: "+50", join: true, cardClass: "card-ai", pClass: "prog-ai", img: aiImg },
  { id: 2, title: "Green Campus", para: "Sustainability Initiative", tag: "Design", pts: "+40", join: false, cardClass: "card-green", pClass: "prog-green", img: greenImg },
  { id: 3, title: "Blockchain App", para: "Decentralized Finance", tag: "Web3", pts: "+60", join: true, cardClass: "card-blue", pClass: "prog-blue", img: blockImg },
  { id: 4, title: "Robotics Challenge", para: "Smart Automation", tag: "Hardware", pts: "+35", join: false, cardClass: "card-orange", pClass: "prog-orange", img: robotImg }
];

export default function TrendingProjects() {
  return (
    <div className="trending-section-wrapper">
      <div className="trending-top-bar">
        <h2 className="trending-title">Trending Projects</h2>
        <div className="dots-container">
          <span className="dot active"></span>
          {[...Array(8)].map((_, i) => <span key={i} className="dot"></span>)}
        </div>
        <a href="#" className="view-all-orange">
          View All <ChevronRight size={18} />
        </a>
      </div>

      <Row className="gx-3">
        {projects.map((p) => (
          <Col lg={3} md={6} key={p.id}>
            <div className={`project-card-flat ${p.cardClass}`}>
              <div className="card-info">
                <h5 className="title">{p.title} <span className="slash">/</span></h5>
                <p className="description">{p.para}</p>
                <div className="tag-pill">{p.tag}</div>
                <div className="points">{p.pts} Points</div>
              </div>

              <div className="card-icon">
                <img src={p.img} alt="3d project icon" />
              </div>

              <div className="card-footer mt-auto">
                <div className={`progress-thin ${p.pClass} mb-3`}>
                  <div className="fill"></div>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="avatars">
                    <img src={`https://i.pravatar.cc/40?u=${p.id}a`} alt="user1" />
                    <img src={`https://i.pravatar.cc/40?u=${p.id}b`} alt="user2" />
                  </div>
                  {p.join ? (
                    <button className="join-btn-sm">Join Team</button>
                  ) : (
                    <div className="active-bar-sm">
                      <div className="inner-fill" style={{width: '60%'}}></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}