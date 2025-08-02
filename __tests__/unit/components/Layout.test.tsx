import { render, screen } from '@testing-library/react';
import Layout from '../../components/Layout';
describe('Layout Component', () => {
  test('renders children content', () => {
    render(<Layout><div>Child Content</div></Layout>);
    const childElement = screen.getByText(/child content/i);
    expect(childElement).toBeInTheDocument();
  });
});