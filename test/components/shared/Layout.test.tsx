import React from 'react';
import { render } from '@testing-library/react';
import Layout from '../../src/components/shared/Layout';

jest.mock('../../src/components/shared/Header', () => () => <div>Header Component</div>);
jest.mock('../../src/components/shared/Footer', () => () => <div>Footer Component</div>);

describe('Layout component', () => {
  it('renders header, footer, and children', () => {
    const { getByText } = render(<Layout><div>Main Content</div></Layout>);
    expect(getByText('Header Component')).toBeInTheDocument();
    expect(getByText('Footer Component')).toBeInTheDocument();
    expect(getByText('Main Content')).toBeInTheDocument();
  });
});