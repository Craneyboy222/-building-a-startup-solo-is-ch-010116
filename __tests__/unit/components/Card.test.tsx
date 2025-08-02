import { render, screen } from '@testing-library/react';
import Card from '../../components/Card';
describe('Card Component', () => {
  test('renders card with title and content', () => {
    render(<Card title="Card Title">Card Content</Card>);
    const titleElement = screen.getByText(/card title/i);
    const contentElement = screen.getByText(/card content/i);
    expect(titleElement).toBeInTheDocument();
    expect(contentElement).toBeInTheDocument();
  });
});