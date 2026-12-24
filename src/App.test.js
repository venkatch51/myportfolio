import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the AEM portfolio and its main sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /building digital experiences from content to code/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^Experience\.$/ })).toBeInTheDocument();
  expect(screen.getByText('Persistent Systems')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /expertise/i })).toHaveAttribute('href', '#expertise');
});
