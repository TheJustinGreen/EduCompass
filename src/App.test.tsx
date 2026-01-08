import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { describe, it, expect } from 'vitest';

describe('App', () => {
    it('renders key components', () => {
        render(<App />);
        expect(screen.getByText(/Find your perfect/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/What do you want to study/i)).toBeInTheDocument();
    });

    it('performs smart search (e.g. searching "Doctor" finds Medicine)', () => {
        render(<App />);
        const searchInput = screen.getByPlaceholderText(/What do you want to study/i);
        const searchBtn = screen.getByRole('button', { name: /Search/i });

        fireEvent.change(searchInput, { target: { value: 'Doctor' } });
        fireEvent.click(searchBtn);

        // Should find UCT (offers Medicine)
        expect(screen.getByText(/University of Cape Town/i)).toBeInTheDocument();
        // Should show "MBChB" (Top Match)
        expect(screen.getByText(/MBChB \(Medicine/i)).toBeInTheDocument();
    });

    it('shows suggestions for related fields', () => {
        render(<App />);
        const searchInput = screen.getByPlaceholderText(/What do you want to study/i);
        const searchBtn = screen.getByRole('button', { name: /Search/i });

        fireEvent.change(searchInput, { target: { value: 'Doctor' } });
        fireEvent.click(searchBtn);

        // Check for "You might also like" section
        expect(screen.getByText(/You might also like/i)).toBeInTheDocument();
    });
});
