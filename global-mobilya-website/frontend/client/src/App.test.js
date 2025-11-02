import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header with company name', () => {
  render(<App />);
  // Use a more specific query to target the logo link inside the header
  const logoLink = screen.getByRole('link', { name: /Global Mobilya/i });
  // Ensure the link is inside an element with the 'logo' class for more specificity
  expect(logoLink.closest('div')).toHaveClass('logo');
  expect(logoLink).toBeInTheDocument();
});
