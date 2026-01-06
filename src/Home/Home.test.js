import { render, screen } from '@testing-library/react-native';
import Home from './Home';

describe('Home', () => {
  it('should render', () => {
    render(<Home />);
    expect(screen.getByText('Home')).toBeTruthy();
  });
});
