import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DeepSpaceHUD } from '../universe/ui/DeepSpaceHUD';
afterEach(cleanup);
const props = { body: undefined, paused: false, lowFx: false, labels: true, speedIndex: 1, onSelect: vi.fn(), onClose: vi.fn(), onReset: vi.fn(), onPause: vi.fn(), onLabels: vi.fn(), onLowFx: vi.fn(), onSpeed: vi.fn(), onSolar: vi.fn() };
describe('Exploration controls', () => {
  it('keeps multiple destination groups collapsed independently', () => {
    render(<DeepSpaceHUD {...props}/>);
    fireEvent.click(screen.getByRole('button', {name:'Galaxies'}));
    fireEvent.click(screen.getByRole('button', {name:'Nebulae'}));
    expect(screen.getByRole('button', {name:'Galaxies'})).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', {name:'Nebulae'})).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(screen.getByRole('button', {name:'Galaxies'}));
    expect(screen.getByRole('button', {name:'Nebulae'})).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(screen.getByRole('button', {name:'Andromeda'}));
    expect(props.onSelect).toHaveBeenCalledWith('andromeda');
  });
  it('opens and closes keyboard-accessible help', () => {
    render(<DeepSpaceHUD {...props}/>);
    fireEvent.click(screen.getByRole('button', {name:'Exploration controls'}));
    expect(screen.getByRole('dialog')).toBeVisible();
    fireEvent.click(screen.getByRole('button', {name:/^Close$/}));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
