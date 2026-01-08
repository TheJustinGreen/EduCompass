import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { describe, it, expect } from 'vitest';

describe('App', () => {
    it('renders key components', () => {
        render(<App />);
        expect(screen.getByText(/Find your perfect/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/What do you want to study/i)).toBeInTheDocument();
    });

    it('filters institutions based on search', () => {
        render(<App />);
        const searchInput = screen.getByPlaceholderText(/What do you want to study/i);
        const searchBtn = screen.getByRole('button', { name: /Search/i });

        fireEvent.change(searchInput, { target: { value: 'Psychology' } });
        fireEvent.click(searchBtn);

        expect(screen.getByText(/Results for "Psychology"/i)).toBeInTheDocument();
        // Assuming UCT is in the list and offers Psychology
        expect(screen.getByText(/University of Cape Town/i)).toBeInTheDocument();
    });
});
