import { render, screen } from '@testing-library/react';
import App from './App';

test('renders employee payments portal', () => {
  render(<App />);
  
  // Look for your actual app content instead of "learn react"
  const headerElement = screen.getByText(/Employee Payments Portal/i);
  expect(headerElement).toBeInTheDocument();
  
  // Also check for login form elements
  const emailInput = screen.getByPlaceholderText(/employee@company.com/i);
  expect(emailInput).toBeInTheDocument();
  
  const loginButton = screen.getByText(/Employee Login/i);
  expect(loginButton).toBeInTheDocument();
});

test('renders security notice', () => {
  render(<App />);
  const securityElement = screen.getByText(/Internal Employee System/i);
  expect(securityElement).toBeInTheDocument();
});