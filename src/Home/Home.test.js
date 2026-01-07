import { render, screen } from '@testing-library/react-native';
import Home from './Home';

describe('Home', () => {
  it('should render', () => {
    render(<Home />);
    expect(screen.getByText('Header')).toBeTruthy();
  });
});

describe('Home', () => {
  it('should render with initial mock data', () => {
    render(<Home />);
    // Check that all 10 items are rendered by looking for text pattern
    const itemTexts = screen.getAllByText(/^Item \d+$/);
    expect(itemTexts).toHaveLength(10);
  });
});

describe('Home', () => {
  it('shoud render the home', () => {
    render(<Home />);
    expect(screen.getByText('Item 0')).toBeTruthy();
  });
});
