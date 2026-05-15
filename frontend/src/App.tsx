import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AnalyzePage from './pages/AnalyzePage';
import GamePage from './pages/GamePage';
import SettingsPage from './pages/SettingsPage';
import QuizListPage from './pages/QuizListPage';   // 추가
import QuizPlayPage from './pages/QuizPlayPage';   // 추가
import { hasApiKey } from './apiKey';
import './index.css';

export default function App() {
  const keyReady = hasApiKey();

  return (
    <>
      <nav className="navbar">
        <NavLink to="/" className="navbar-logo">📰 Bias Detector</NavLink>
        <div className="navbar-links">
          <NavLink to="/"        end className={({ isActive }) => isActive ? 'active' : ''}>홈</NavLink>
          <NavLink to="/analyze"     className={({ isActive }) => isActive ? 'active' : ''}>편향 진단</NavLink>
          <NavLink to="/quiz"        className={({ isActive }) => isActive ? 'active' : ''}>📝 퀴즈</NavLink>
          <NavLink to="/game"        className={({ isActive }) => isActive ? 'active' : ''}>🎮 게임</NavLink>
          <NavLink to="/settings"    className={({ isActive }) => isActive ? 'active' : ''}>
            {keyReady ? '⚙️ 설정' : <span style={{ color: '#e74c3c' }}>⚙️ 설정 ●</span>}
          </NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/"         element={<HomePage />} />
        <Route path="/analyze"  element={<AnalyzePage />} />
        <Route path="/quiz"     element={<QuizListPage />} />
        <Route path="/quiz/:quizId" element={<QuizPlayPage />} />
        <Route path="/game"     element={<GamePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </>
  );
}
