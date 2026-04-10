import { render, screen } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('renders button text', () => {
    render(<Button text="Click me" />);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});