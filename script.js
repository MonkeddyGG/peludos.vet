document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointmentForm');
    const successMessage = document.getElementById('successMessage');
    const ticketDetails = document.getElementById('ticketDetails');
    const btnNewAppointment = document.getElementById('newAppointment');

    const dateInput = document.getElementById('date');
    const timeInput = document.getElementById('time');
    const timeError = document.getElementById('timeError');

    // Prevenir selección de fechas pasadas
    const today = new Date();
    const localDate = new Date(today.getTime() - (today.getTimezoneOffset() * 60000))
        .toISOString()
        .split('T')[0];
    dateInput.setAttribute('min', localDate);

    // Validación de horarios (Profesional, sin alertas intrusivas)
    function validateSchedule() {
        if (!dateInput.value || !timeInput.value) return true;

        const dateString = dateInput.value.replace(/-/g, '/');
        const selectedDate = new Date(dateString);

        const dayOfWeek = selectedDate.getDay(); // 0: Domingo, 6: Sábado
        const selectedTime = timeInput.value;

        // Horario fines de semana restringido hasta las 14:00
        if ((dayOfWeek === 0 || dayOfWeek === 6) && selectedTime > "14:00") {
            timeError.classList.remove('hidden');
            return false;
        } else {
            timeError.classList.add('hidden');
            return true;
        }
    }

    // Escuchadores de eventos para validación en tiempo real
    dateInput.addEventListener('change', validateSchedule);
    timeInput.addEventListener('change', validateSchedule);

    // Procesamiento del formulario
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!validateSchedule()) {
            timeError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        // Extracción de datos
        const petName = document.getElementById('petName').value;
        const serviceSelect = document.getElementById('service');
        const service = serviceSelect.options[serviceSelect.selectedIndex].text;
        const date = dateInput.value;
        const time = timeInput.value;

        // Formato de fecha localizado a México
        const dateObj = new Date(date.replace(/-/g, '/'));
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = dateObj.toLocaleDateString('es-MX', options);

        // Transición de interfaz
        form.classList.add('hidden');
        successMessage.classList.remove('hidden');

        // Generación del ticket de confirmación
        ticketDetails.innerHTML = `
            <p><strong>Paciente Registrado:</strong> ${petName}</p>
            <p><strong>Motivo de Visita:</strong> ${service}</p>
            <p><strong>Fecha Asignada:</strong> ${formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1)}</p>
            <p><strong>Hora:</strong> ${time} hrs.</p>
            <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 1rem 0;">
            <p style="font-size: 0.9rem; color: var(--text-body); margin: 0;">
                Le sugerimos presentarse en recepción 10 minutos antes de su cita para agilizar el proceso de ingreso.
            </p>
        `;
    });

    // Resetear formulario para nueva cita
    btnNewAppointment.addEventListener('click', () => {
        form.reset();
        successMessage.classList.add('hidden');
        form.classList.remove('hidden');
        timeError.classList.add('hidden');
    });
});