import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../src/app/page';

describe('Home page', () => {
  it('renders the learning adventure header', () => {
    render(<Home />);
    const heading = screen.getByText(/ABC Learning Adventure/i);
    expect(heading).toBeInTheDocument();
  });
});