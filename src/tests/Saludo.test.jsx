import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Saludo } from '../components/Saludo';

test('muestra el saludo con el nombre ingresado', async () => {
  render(<Saludo />);

  const input = screen.getByPlaceholderText('Escribe tu nombre');
  const boton = screen.getByRole('button', { name: 'Saludar' });

  await userEvent.type(input, 'José');
  await userEvent.click(boton);

  expect(screen.getByText('Hola, José')).toBeInTheDocument();
});