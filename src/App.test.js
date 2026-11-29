import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the hero heading', () => {
  render(<App />);
  expect(screen.getByText(/Turn Your Vision Into Reality in Days, Not Months/i)).toBeInTheDocument();
});

test('renders the Start Free Trial call to action', () => {
  render(<App />);
  expect(screen.getAllByText(/Start Free Trial/i).length).toBeGreaterThan(0);
});

test('renders the features section', () => {
  render(<App />);
  expect(screen.getByText(/Everything You Need to Succeed/i)).toBeInTheDocument();
});

test('renders the Launchify footer brand', () => {
  render(<App />);
  expect(screen.getByText('Launchify')).toBeInTheDocument();
});
