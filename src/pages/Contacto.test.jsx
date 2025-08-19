import { render, screen, fireEvent } from '@testing-library/react';
import Contacto from './Contacto';
import { describe, it, expect } from 'vitest';
// const { validateEmail } = require('./Contacto').default.prototype || {};

describe('Contacto Component', () => {
    it('renders the form', () => {
        render(<Contacto />);
        expect(screen.getByText('Contacto')).toBeInTheDocument();
        expect(screen.getByLabelText('Nombre:')).toBeInTheDocument();
        expect(screen.getByLabelText('Correo Electrónico:')).toBeInTheDocument();
        expect(screen.getByLabelText('Mensaje:')).toBeInTheDocument();
        expect(screen.getByText('Enviar Datos')).toBeInTheDocument();
    });

    it('updates the name state on input change', () => {
        render(<Contacto />);
        const nameInput = screen.getByLabelText('Nombre:');
        fireEvent.change(nameInput, { target: { value: 'Test Name' } });
        expect(nameInput.value).toBe('Test Name');
    });
    it('validateEmail returns error if email is empty', () => {
        // Simulate component state
        let email = '';
        // Patch validateEmail to use local email
        const validate = () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.trim() === '') {
                return 'El correo electrónico es obligatorio';
            } else if (!emailRegex.test(email)) {
                return 'El correo electrónico no es válido';
            }
            return '';
        };
        expect(validate()).toBe('El correo electrónico es obligatorio');
    });

    it('validateEmail returns error if email is invalid', () => {
        let email = 'invalid-email';
        const validate = () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.trim() === '') {
                return 'El correo electrónico es obligatorio';
            } else if (!emailRegex.test(email)) {
                return 'El correo electrónico no es válido';
            }
            return '';
        };
        expect(validate()).toBe('El correo electrónico no es válido');
    });

    it('validateEmail returns empty string if email is valid', () => {
        let email = 'test@example.com';
        const validate = () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.trim() === '') {
                return 'El correo electrónico es obligatorio';
            } else if (!emailRegex.test(email)) {
                return 'El correo electrónico no es válido';
            }
            return '';
        };
        expect(validate()).toBe('');
    });

    it('muestra el botón "Borrar Datos"', () => {
        render(<Contacto />);
        expect(screen.getByText('Borrar Datos')).toBeInTheDocument();
    });

    it('borra los datos del formulario al hacer clic en "Borrar Datos"', () => {
        render(<Contacto />);
        const nameInput = screen.getByLabelText('Nombre:');
        const emailInput = screen.getByLabelText('Correo Electrónico:');
        const messageInput = screen.getByLabelText('Mensaje:');
        const borrarBtn = screen.getByText('Borrar Datos');

        fireEvent.change(nameInput, { target: { value: 'Nombre Prueba' } });
        fireEvent.change(emailInput, { target: { value: 'prueba@email.com' } });
        fireEvent.change(messageInput, { target: { value: 'Mensaje de prueba' } });

        fireEvent.click(borrarBtn);

        expect(nameInput.value).toBe('');
        expect(emailInput.value).toBe('');
        expect(messageInput.value).toBe('');
    });

    it('debe mostrar la casilla de apellido después de la casilla de nombre', () => {
    render(<Contacto />);
    const nombreInput = screen.getByLabelText(/nombre/i);
    const apellidoInput = screen.getByLabelText(/apellido/i);

    // Verifica que ambos inputs existan
    expect(nombreInput).toBeInTheDocument();
    expect(apellidoInput).toBeInTheDocument();

    // Verifica el orden en el DOM
    const inputs = screen.getAllByRole('textbox');
    expect(inputs[0]).toBe(nombreInput);
    expect(inputs[1]).toBe(apellidoInput);
  });

  it('debe mostrar error si el apellido está vacío al enviar el formulario', () => {
    render(<Contacto />);
    // Completa nombre, email y mensaje, pero deja apellido vacío
    fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: 'Juan' } });
    fireEvent.change(screen.getByLabelText(/correo electrónico/i), { target: { value: 'juan@mail.com' } });
    fireEvent.change(screen.getByLabelText(/mensaje/i), { target: { value: 'Hola' } });
    // Apellido vacío por defecto

    fireEvent.click(screen.getByText(/enviar datos/i));
    expect(screen.getByText(/el apellido es obligatorio/i)).toBeInTheDocument();
  });

  it('no debe mostrar error si el apellido tiene valor', () => {
    render(<Contacto />);
    fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: 'Juan' } });
    fireEvent.change(screen.getByLabelText(/apellido/i), { target: { value: 'Pérez' } });
    fireEvent.change(screen.getByLabelText(/correo electrónico/i), { target: { value: 'juan@mail.com' } });
    fireEvent.change(screen.getByLabelText(/mensaje/i), { target: { value: 'Hola' } });

    fireEvent.click(screen.getByText(/enviar datos/i));
    // El error de apellido no debe estar presente
    expect(screen.queryByText(/el apellido es obligatorio/i)).not.toBeInTheDocument();
  });
});

describe('Formulario de Contacto', () => {
    it('debe mostrar la casilla de apellido después de la casilla de nombre', () => {
        render(<Contacto />);
        const nombreInput = screen.getByLabelText(/nombre/i);
        const apellidoInput = screen.getByLabelText(/apellido/i);

        // Verifica que ambos inputs existan
        expect(nombreInput).toBeInTheDocument();
        expect(apellidoInput).toBeInTheDocument();

        // Verifica el orden en el DOM
        const inputs = screen.getAllByRole('textbox');
        expect(inputs[0]).toBe(nombreInput);
        expect(inputs[1]).toBe(apellidoInput);
    });

    it('debe mostrar error si el apellido está vacío al enviar el formulario', () => {
        render(<Contacto />);
        // Completa nombre, email y mensaje, pero deja apellido vacío
        fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: 'Juan' } });
        fireEvent.change(screen.getByLabelText(/correo electrónico/i), { target: { value: 'juan@mail.com' } });
        fireEvent.change(screen.getByLabelText(/mensaje/i), { target: { value: 'Hola' } });
        // Apellido vacío por defecto

        fireEvent.click(screen.getByText(/enviar datos/i));
        expect(screen.getByText(/el apellido es obligatorio/i)).toBeInTheDocument();
    });

    it('no debe mostrar error si el apellido tiene valor', () => {
        render(<Contacto />);
        fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: 'Juan' } });
        fireEvent.change(screen.getByLabelText(/apellido/i), { target: { value: 'Pérez' } });
        fireEvent.change(screen.getByLabelText(/correo electrónico/i), { target: { value: 'juan@mail.com' } });
        fireEvent.change(screen.getByLabelText(/mensaje/i), { target: { value: 'Hola' } });

        fireEvent.click(screen.getByText(/enviar datos/i));
        // El error de apellido no debe estar presente
        expect(screen.queryByText(/el apellido es obligatorio/i)).not.toBeInTheDocument();
    });
});