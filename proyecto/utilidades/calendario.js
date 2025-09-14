function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}
function initCalendar() {

    const date = new Date();

    const renderCalendar = () => {
        date.setDate(1);

        const monthNames = [
            "Enero",
            "Febrero",
            "Marzo",
            "Abril",
            "Mayo",
            "Junio",
            "Julio",
            "Agosto",
            "Septiembre",
            "Octubre",
            "Noviembre",
            "Diciembre"
        ];

        //console.log(`---------- NEW CONSOLE LOG ----------`);

        const currentMonthIndex = date.getMonth();
        //console.log(`Month Index of ${monthNames[date.getMonth()]} is ${currentMonthIndex}`);

        const currentMonthLastDate = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
        //console.log(`last day of ${monthNames[date.getMonth()]} is ${currentMonthLastDate}`);

        const prevMonthLastDay = new Date(date.getFullYear(), date.getMonth(), 0).getDate();
        //console.log(`last day of ${monthNames[date.getMonth() - 1]} is ${prevMonthLastDay}`);

        const currentMonthFirstDayIndex = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
        //console.log(`First day index of ${monthNames[date.getMonth()]} is ${currentMonthFirstDayIndex}`);

        const currentMonthLastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDay();
        //console.log(`Last day index of ${monthNames[date.getMonth()]} is ${currentMonthLastDay}`);

        const curMonthLastWeekDaysRemaining = 7 - 1 - currentMonthLastDay;
        //console.log(`We need to input ${curMonthLastWeekDaysRemaining} days of the next month into current month's calendar`);

        document.querySelector('.month-name').textContent = monthNames[currentMonthIndex];





        const calContainer = document.querySelector('.calendar-container');

        let day = "";

        for (let x = currentMonthFirstDayIndex; x > 0; x--) {
            day += `<div class="prev-day">${prevMonthLastDay - x + 1}</div>`;
            calContainer.innerHTML = day;
        };

        for (let i = 1; i <= currentMonthLastDate; i++) {
            const currentDate = new Date(date.getFullYear(), date.getMonth(), i);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (currentDate.getTime() === today.getTime()) {
                day += `<div class="current-day">${i}</div>`;
            } else if (currentDate.getTime() < today.getTime()) {
                day += `<div class="calendar-day past-day">${i}</div>`;
            } else {
                day += `<div class="calendar-day">${i}</div>`;
            }
            calContainer.innerHTML = day;
        }

        for (let j = 1; j <= curMonthLastWeekDaysRemaining; j++) {
            day += `<div class="next-day">${j}</div>`;
            calContainer.innerHTML = day;
        }



        let leftBox = document.getElementById('left-box');
        if (!leftBox) {
            leftBox = document.createElement('div');
            leftBox.id = 'left-box';
            document.body.appendChild(leftBox);

            let username = getCookie('username');
            // Título temporal mientras carga
            leftBox.innerHTML = `<h2>Citas próximas de ${username}</h2>`;
            // Delegación de eventos para el botón cancelar cita
            leftBox.addEventListener('click', function (e) {
                if (e.target.classList.contains('cancel-cita-btn')) {
                    e.preventDefault();
                    removeCancelModal();

                    const fecha = e.target.getAttribute('data-fecha');
                    const hora = e.target.getAttribute('data-hora');

                    // Crear ventana modal de confirmación
                    const modal = document.createElement('div');
                    modal.id = 'cancel-cita-modal';
                    modal.style.position = 'fixed';
                    modal.style.top = '0';
                    modal.style.left = '0';
                    modal.style.width = '100vw';
                    modal.style.height = '100vh';
                    modal.style.background = 'rgba(0,0,0,0.35)';
                    modal.style.display = 'flex';
                    modal.style.alignItems = 'center';
                    modal.style.justifyContent = 'center';
                    modal.style.zIndex = '99999';

                    modal.innerHTML = `
                                        <div style="background:#fff;padding:32px 28px 24px 28px;border-radius:12px;box-shadow:0 4px 24px #0003;min-width:320px;max-width:90vw;text-align:center;">
                                            <h3 style="margin-bottom:18px;">¿Está seguro de que quiere cancelar la cita?</h3>
                                            <div style="margin-bottom:18px;">
                                                <b>Fecha:</b> ${fecha}<br>
                                                <b>Hora:</b> ${hora}
                                            </div>
                                            <button id="mantener-cita-btn" style="margin-right:18px;padding:8px 18px;border-radius:6px;border:1px solid #ccc;background:#e7eaff;color:#30297f;cursor:pointer;">Mantener Cita</button>
                                            <button id="confirm-cancel-cita-btn" style="padding:8px 18px;border-radius:6px;border:1px solid #dc3545;background:#dc3545;color:#fff;cursor:pointer;">Cancelar Cita</button>
                                        </div>
                                    `;
                    document.body.appendChild(modal);

                    document.getElementById('mantener-cita-btn').onclick = function () {
                        removeCancelModal();
                    };
                    document.getElementById('confirm-cancel-cita-btn').onclick = function () {
                        // Lógica para eliminar la cita
                        $.ajax({
                            url: 'http://localhost:3000/citas',
                            type: 'DELETE',
                            data: {
                                username: getCookie('username'),
                                fecha: fecha,
                                hora: hora
                            },
                            success: function () {
                                removeCancelModal();
                                leftBox.innerHTML = '<p>Actualizando citas...</p>';
                                setTimeout(() => location.reload(), 500);
                            },
                            error: function () {
                                alert('No se pudo cancelar la cita.');
                                removeCancelModal();
                            }
                        });
                    };
                }
            });


            if (username === 'admin') {
                // ADMIN: Mostrar todas las citas de todos los usuarios, separadas en pasadas y próximas, y mostrar "con Nombre"
                $.ajax({
                    url: 'http://localhost:3000/usuarios', // Debe devolver [{username, nombre}]
                    type: 'GET',
                    success: function (usuarios) {
                        // Mapea username -> nombre
                        const userMap = {};
                        usuarios.forEach(u => userMap[u.username] = u.nombre);

                        $.ajax({
                            url: 'http://localhost:3000/citas/todas', // Debe devolver todas las citas
                            type: 'GET',
                            success: function (response) {
                                // Ordenar citas por fecha y hora
                                response.sort(function (a, b) {
                                    const [da, ma, ya] = a.fecha.split('-').map(Number);
                                    const [db, mb, yb] = b.fecha.split('-').map(Number);
                                    const ha = a.hora.split(':').map(Number);
                                    const hb = b.hora.split(':').map(Number);
                                    const dateA = new Date(ya, ma - 1, da, ha[0], ha[1]);
                                    const dateB = new Date(yb, mb - 1, db, hb[0], hb[1]);
                                    return dateA - dateB;
                                });

                                // Separar próximas y pasadas
                                const now = new Date();
                                const citasProximas = [];
                                const citasPasadas = [];
                                response.forEach(cita => {
                                    const [d, m, y] = cita.fecha.split('-').map(Number);
                                    const [h, min] = cita.hora.split(':').map(Number);
                                    const citaDate = new Date(y, m - 1, d, h, min);
                                    if (citaDate >= now) {
                                        citasProximas.push({ ...cita, citaDate });
                                    } else {
                                        citasPasadas.push({ ...cita, citaDate });
                                    }
                                });

                                let html = '';
                                if (citasPasadas.length > 0) {
                                    html += `<h2 style="font-size:1.1em;margin-bottom:8px;text-align:center;">Citas pasadas (todos los usuarios)</h2>`;
                                    html += `<div style="display:flex;flex-direction:column;align-items:center;">`;
                                    html += citasPasadas.map(cita =>
                                        `<div style="margin-bottom:16px; border-bottom:1px solid #eee; padding-bottom:8px; width:90%; max-width:340px; text-align:center;">
                                            <span style="color:#888;">${cita.fecha} ${cita.hora}</span>
                                            <div style="font-size:0.92em;color:#b0b0b0;margin-top:2px;">con ${userMap[cita.username] || cita.username}</div>
                                        </div>`
                                    ).join('');
                                    html += `</div>`;
                                }
                                if (citasProximas.length > 0) {
                                    html += `<h2 style="font-size:1.1em;margin-top:18px;margin-bottom:8px;text-align:center;">Citas próximas (todos los usuarios)</h2>`;
                                    html += `<div style="display:flex;flex-direction:column;align-items:center;">`;
                                    html += citasProximas.map(cita =>
                                        `<div style="margin-bottom:16px; border-bottom:1px solid #eee; padding-bottom:8px; width:90%; max-width:340px; text-align:center;">
                                            <span>${cita.fecha} ${cita.hora}</span>
                                            <div style="font-size:0.92em;color:#888;margin-top:2px;">con ${userMap[cita.username] || cita.username}</div>
                                        </div>`
                                    ).join('');
                                    html += `</div>`;
                                }
                                if (!html) html = '<p>No hay citas registradas.</p>';
                                leftBox.innerHTML = html;
                            },
                            error: function (error) {
                                leftBox.innerHTML = '<p>Error al cargar las citas.</p>';
                                console.log(error);
                            }
                        });
                    },
                    error: function (error) {
                        leftBox.innerHTML = '<p>Error al cargar los usuarios.</p>';
                        console.log(error);
                    }
                });
            } else {
                // USUARIO NORMAL: Solo sus citas, separadas en pasadas y próximas
                $.ajax({
                    url: 'http://localhost:3000/citas/usuario',
                    type: 'GET',
                    data: {
                        username: username
                    },
                    success: function (response) {
                        // Ordenar citas por fecha y hora
                        response.sort(function (a, b) {
                            const [da, ma, ya] = a.fecha.split('-').map(Number);
                            const [db, mb, yb] = b.fecha.split('-').map(Number);
                            const ha = a.hora.split(':').map(Number);
                            const hb = b.hora.split(':').map(Number);
                            const dateA = new Date(ya, ma - 1, da, ha[0], ha[1]);
                            const dateB = new Date(yb, mb - 1, db, hb[0], hb[1]);
                            return dateA - dateB;
                        });

                        // Separar próximas y pasadas
                        const now = new Date();
                        const citasProximas = [];
                        const citasPasadas = [];
                        response.forEach(cita => {
                            const [d, m, y] = cita.fecha.split('-').map(Number);
                            const [h, min] = cita.hora.split(':').map(Number);
                            const citaDate = new Date(y, m - 1, d, h, min);
                            if (citaDate >= now) {
                                citasProximas.push({ ...cita, citaDate });
                            } else {
                                citasPasadas.push({ ...cita, citaDate });
                            }
                        });

                        let html = '';
                        if (citasPasadas.length > 0) {
                            html += `<h2 style="font-size:1.1em;margin-bottom:8px;">Citas pasadas de ${username}</h2>`;
                            html += citasPasadas.map(cita =>
                                `<p style="color:#888;">${cita.fecha} ${cita.hora}</p>`
                            ).join('');
                        }
                        if (citasProximas.length > 0) {
                            html += `<h2 style="font-size:1.1em;margin-top:18px;margin-bottom:8px;text-align:center;">Citas próximas de ${username}</h2>`;
                            html += `<div style="display:flex;flex-direction:column;align-items:center;">`;
                            html += citasProximas.map(cita =>
                                `<div style="margin-bottom:16px; border-bottom:1px solid #eee; padding-bottom:8px; width:90%; max-width:340px; text-align:center;">
                                    <span>${cita.fecha} ${cita.hora}</span>
                                    <br>
                                    <button class="cancel-cita-btn"
                                        data-fecha="${cita.fecha}"
                                        data-hora="${cita.hora}"
                                        style="margin-top:4px;background:none;border:none;color:#dc3545;font-size:0.95em;cursor:pointer;padding:2px 6px;border-radius:4px;transition:background 0.2s;">
                                        Cancelar cita
                                    </button>
                                </div>`
                            ).join('');
                            html += `</div>`;
                        }
                        if (!html) html = '<p>No hay citas registradas.</p>';
                        leftBox.innerHTML = html;
                    },
                    error: function (error) {
                        leftBox.innerHTML = '<p>Error al cargar las citas.</p>';
                        console.log(error);
                    }
                });
            }
        }




        const currentDays = document.querySelectorAll('.current-day');
        const calendarDays = document.querySelectorAll('.calendar-day');
        let selectedDay = document.querySelector('.current-day');

        let selectedDayBox = document.getElementById('selected-day-box');
        if (!selectedDayBox) {
            selectedDayBox = document.createElement('div');
            selectedDayBox.id = 'selected-day-box';
            document.body.appendChild(selectedDayBox);


            selectedDayBox.addEventListener('click', function (event) {

                if (event.target.tagName === 'BUTTON') {
                    const selectedHour = event.target.textContent;
                    const selectedDate = selectedDayBox.querySelector('h2').textContent.split(' ')[0];
                    const selectedMonth = selectedDayBox.querySelector('h2').textContent.split(' ')[1];
                    const currentYear = new Date().getFullYear();
                    const selectedYear = currentYear;
                    const confirmed = window.confirm(`¿Estás seguro de que quieres reservar cita el ${selectedDate} de ${selectedMonth} de ${selectedYear} a las ${selectedHour}?`);
                    if (confirmed) {
                        let selectedDatePadded = String(selectedDate).padStart(2, '0');
                        let currentMonthPadded = String(monthNames.indexOf(selectedMonth) + 1).padStart(2, '0');

                        $.ajax({
                            url: 'http://localhost:3000/citas',
                            type: 'POST',
                            data: {
                                fecha: `${selectedDatePadded}-${currentMonthPadded}-${selectedYear}`,
                                hora: selectedHour,
                                username: getCookie('username')
                            },
                            success: function (response) {

                                console.log(response);
                                setTimeout(function () {
                                    location.reload();
                                }, 1000);
                            },
                            error: function (error) {

                                console.log(error);
                            }
                        });
                    }
                }
            });
        }
        currentDays.forEach(day => {
            day.addEventListener('click', function () {

                if (selectedDay) {
                    selectedDay.style.backgroundColor = 'white';
                    selectedDay.style.color = '#435165';
                }


                this.style.backgroundColor = '#69c4fd';
                this.style.color = 'white';


                selectedDay = this;


                const morningHours = Array.from({ length: 5 }, (_, i) => `<div class="hour-set"><button>${9 + i}:00</button><button>${9 + i}:30</button></div>`).join('');
                const afternoonHours = Array.from({ length: 4 }, (_, i) => `<div class="hour-set"><button>${17 + i}:00</button><button>${17 + i}:30</button></div>`).join('');

                selectedDayBox.innerHTML = `
                    <h2>${this.textContent} ${monthNames[currentMonthIndex]}</h2>
                    <ul class="hour-selector">
                        ${morningHours}
                        ${afternoonHours}
                    </ul>
                `;

                const day = this.textContent.padStart(2, '0');
                const month = (monthNames.indexOf(monthNames[currentMonthIndex]) + 1).toString().padStart(2, '0');


                $.ajax({
                    url: 'http://localhost:3000/citas',
                    type: 'GET',
                    data: {
                        date: `${day}-${month}-${new Date().getFullYear()}`
                    },
                    success: function (appointments) {
                        appointments.forEach(appointment => {

                            const appointmentButton = $(`.hour-selector button`).filter(function () {
                                return $(this).text() === appointment.hora;
                            });
                            if (appointmentButton.length) {

                                appointmentButton.css('background-color', '#fc4e5f');
                                appointmentButton.prop('disabled', true);
                            }
                        });
                    }
                });
            });
        });

        calendarDays.forEach(day => {
            day.addEventListener('click', function () {

                if (selectedDay) {
                    selectedDay.style.backgroundColor = 'white';
                    selectedDay.style.color = '#435165';
                }


                this.style.backgroundColor = '#69c4fd';
                this.style.color = 'white';


                selectedDay = this;


                let selectedDayBox = document.getElementById('selected-day-box');
                if (!selectedDayBox) {
                    selectedDayBox = document.createElement('div');
                    selectedDayBox.id = 'selected-day-box';
                    document.body.appendChild(selectedDayBox);
                }

                const morningHours = Array.from({ length: 5 }, (_, i) => `<div class="hour-set"><button>${9 + i}:00</button><button>${9 + i}:30</button></div>`).join('');
                const afternoonHours = Array.from({ length: 4 }, (_, i) => `<div class="hour-set"><button>${17 + i}:00</button><button>${17 + i}:30</button></div>`).join('');

                selectedDayBox.innerHTML = `
                    <h2>${this.textContent} ${monthNames[currentMonthIndex]}</h2>
                    <ul class="hour-selector">
                        ${morningHours}
                        ${afternoonHours}
                    </ul>
                `;


                const day = this.textContent.padStart(2, '0');
                const month = (monthNames.indexOf(monthNames[currentMonthIndex]) + 1).toString().padStart(2, '0');


                $.ajax({
                    url: 'http://localhost:3000/citas',
                    type: 'GET',
                    data: {
                        date: `${day}-${month}-${new Date().getFullYear()}`
                    },
                    success: function (appointments) {
                        appointments.forEach(appointment => {

                            const appointmentButton = $(`.hour-selector button`).filter(function () {
                                return $(this).text() === appointment.hora;
                            });
                            if (appointmentButton.length) {

                                appointmentButton.css('background-color', '#fc4e5f');
                                appointmentButton.prop('disabled', true);
                            }
                        });
                    }
                });
            });
        });




    }

    document.querySelector('.left-arrow').addEventListener("click", () => {
        if (date.getFullYear() > new Date().getFullYear() || (date.getFullYear() === new Date().getFullYear() && date.getMonth() > 0)) {
            date.setMonth(date.getMonth() - 1);
            renderCalendar();
        }
    })

    document.querySelector('.right-arrow').addEventListener("click", () => {
        if (date.getFullYear() < new Date().getFullYear() || (date.getFullYear() === new Date().getFullYear() && date.getMonth() < 11)) {
            date.setMonth(date.getMonth() + 1);
            renderCalendar();
        }
    })

    renderCalendar();
}

// Eliminar cualquier ventana de confirmación previa
function removeCancelModal() {
    const modal = document.getElementById('cancel-cita-modal');
    if (modal) modal.remove();
}




