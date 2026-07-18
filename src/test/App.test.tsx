import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import App from '../App';

// Mock Lucide icons
vi.mock('lucide-react', () => ({
  Compass: () => <div data-testid="mock-compass" />,
  ShieldCheck: () => <div data-testid="mock-shield" />,
  Layers: () => <div data-testid="mock-layers" />,
  MapPin: () => <div data-testid="mock-mappin" />,
  Accessibility: () => <div data-testid="mock-accessibility" />,
  Clock: () => <div data-testid="mock-clock" />,
  Activity: () => <div data-testid="mock-activity" />,
  Volume2: () => <div data-testid="mock-volume" />,
  TrendingUp: () => <div data-testid="mock-trending" />,
  AlertTriangle: () => <div data-testid="mock-alert" />
}));

describe('Vanguard Frontend Application Render Suite', () => {
  it('should render skip to content link for WCAG AA compliance', () => {
    render(<App />);
    const skipLink = screen.getByText(/skip to main content/i);
    expect(skipLink).toBeDefined();
    expect(skipLink.getAttribute('href')).toBe('#main-content');
  });

  it('should render secure gemini proxy status badge', () => {
    render(<App />);
    expect(screen.getByText(/SECURE GEMINI PROXY SYSTEM ENABLED/i)).toBeDefined();
  });

  it('should render the flowadvisor card title', () => {
    render(<App />);
    expect(screen.getByText(/FLOWADVISOR ACTIVE DECISION ENGINE/i)).toBeDefined();
  });

  it('should render stadium floorplan concourse map description', () => {
    render(<App />);
    const svgMap = screen.getByLabelText(/Estadio Azteca Concourse Floor Plan and Heatmap/i);
    expect(svgMap).toBeDefined();
  });

  it('should toggle accessibility mode when simulator control clicked', () => {
    render(<App />);
    const accessBtn = screen.getByRole('button', { name: /Toggle accessibility requirements/i });
    expect(accessBtn).toBeDefined();
    
    // Toggle state triggers callback
    fireEvent.click(accessBtn);
    expect(accessBtn.getAttribute('aria-pressed')).toBe('true');
  });
});
