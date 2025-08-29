import React from 'react';
import { render } from '@testing-library/react-native';
import { Button } from '../src/components/ui/Button';
import { ThemeProvider } from '../src/theme';

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button title="Test Button" />
      </ThemeProvider>
    );
    
    expect(getByText('Test Button')).toBeTruthy();
  });
});