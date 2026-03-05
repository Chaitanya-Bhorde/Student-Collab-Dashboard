 import React from 'react';
import { ChevronRight } from 'lucide-react';

import projectsIcon from '../assets/projects-icon.png';
import contributionsIcon from '../assets/contributions-icon.png';
import pointsIcon from '../assets/points-icon.png';

export default function StatsBar() {
  return (
    <div className="stats-floating-wrapper d-none d-md-block">
      <div className="stats-floating-container">
        
        <div className="stat-item">
          <img src={projectsIcon} className="stat-icon-img" alt="projects" />
          <div>
            <p className="stat-number">500+</p>
            <p className="stat-label">Active Projects</p>
          </div>
        </div>

        <div className="stat-item">
          <img src={contributionsIcon} className="stat-icon-img" alt="contributions" />
          <div>
            <p className="stat-number">50K+</p>
            <p className="stat-label">Contributions</p>
          </div>
        </div>

        <div className="stat-item">
          <img src={pointsIcon} className="stat-icon-img" alt="points" />
          <div>
            <p className="stat-number">100K+</p>
            <p className="stat-label">Points Earned</p>
          </div>
        </div>

        <div className="stat-item-contributors">
         
          <div className="d-flex flex-column align-items-center">
            <div className="avatar-stack-stats mb-1">
              <img src="https://i.pravatar.cc/100?u=1" alt="u1" />
              <img src="https://i.pravatar.cc/100?u=2" alt="u2" />
              <img src="https://i.pravatar.cc/100?u=3" alt="u3" />
              <div className="arrow-circle-bg">
                <ChevronRight size={14} color="#000" />
              </div>
            </div>
            <p className="stat-label fw-bold text-dark mb-0">Top Contributors</p>
          </div>
        </div>

      </div>
    </div>
  );
}