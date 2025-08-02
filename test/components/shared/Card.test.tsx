import React from 'react';
import { render } from '@testing-library/react';
import Card from '../../src/components/shared/Card';

describe('Card component', () => {
  it('renders title and children', () => {
    const { getByText } = render(<Card title=\