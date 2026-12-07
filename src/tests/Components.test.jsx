import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from '../components/Button';
import InputField from '../components/InputField';
import SearchBar from '../components/SearchBar';

describe('Reusable UI Components', () => {
  test('Button renders children and triggers click handler', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Save Changes</Button>);

    const btn = screen.getByRole('button', { name: /save changes/i });
    await user.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('InputField toggles password visibility and renders error messages', async () => {
    const user = userEvent.setup();
    render(
      <InputField
        label="Password"
        name="password"
        type="password"
        value="secret123"
        onChange={() => {}}
        error="Password is required"
      />
    );

    const input = screen.getByLabelText(/^password$/i);
    expect(input).toHaveAttribute('type', 'password');
    expect(screen.getByRole('alert')).toHaveTextContent('Password is required');

    const toggleBtn = screen.getByRole('button', { name: /show password/i });
    await user.click(toggleBtn);
    expect(input).toHaveAttribute('type', 'text');
  });

  test('SearchBar updates and clears search text', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<SearchBar value="react" onChange={onChange} placeholder="Search notes..." />);

    const clearBtn = screen.getByRole('button', { name: /clear search/i });
    await user.click(clearBtn);
    expect(onChange).toHaveBeenCalledWith('');
  });
});
