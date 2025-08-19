  // --- Elementos del DOM ---
        const tablaSelect = document.getElementById('tabla');
        const ejercicioDiv = document.getElementById('ejercicio');
        const verificarBtn = document.getElementById('verificar');
        const resultadoDiv = document.getElementById('resultado');
        const customAlert = document.getElementById('custom-alert');
        const alertMessage = document.getElementById('alert-message');

        // --- Funciones de la Alerta Personalizada ---
        function showAlert(message) {
            alertMessage.textContent = message;
            customAlert.classList.remove('hidden');
        }

        function closeAlert() {
            customAlert.classList.add('hidden');
        }

        // --- Lógica Principal de la Aplicación ---
        function generarEjercicio() {
            const tabla = tablaSelect.value;
            if (!tabla) {
                showAlert('Por favor, selecciona una tabla para empezar.');
                return;
            }

            ejercicioDiv.innerHTML = '';
            resultadoDiv.innerHTML = '';
            
            // Genera 10 preguntas de multiplicación
            for (let i = 1; i <= 10; i++) {
                const preguntaHTML = `
                    <div class="pregunta flex items-center justify-between bg-black/20 p-3 rounded-lg text-lg animate-fade-in">
                        <span class="font-mono">${tabla} x ${i} =</span>
                        <input type="number" id="respuesta${i}" class="bg-transparent border-b-2 border-cyan-400 w-20 text-center text-xl focus:outline-none focus:border-cyan-200 transition-colors duration-300" placeholder="?">
                    </div>
                `;
                ejercicioDiv.innerHTML += preguntaHTML;
            }
            
            ejercicioDiv.classList.remove('hidden');
            verificarBtn.classList.remove('hidden');
        }

        function verificarRespuestas() {
            const tabla = parseInt(tablaSelect.value);
            let correctas = 0;

            for (let i = 1; i <= 10; i++) {
                const inputElement = document.getElementById(`respuesta${i}`);
                const respuesta = parseInt(inputElement.value);
                
                // Limpiar clases de validación previas
                inputElement.parentElement.classList.remove('border-green-500', 'border-red-500');
                inputElement.classList.remove('text-green-400', 'text-red-400');

                // Validar la respuesta
                if (!isNaN(respuesta) && respuesta === tabla * i) {
                    correctas++;
                    inputElement.parentElement.classList.add('border', 'border-green-500');
                    inputElement.classList.add('text-green-400');
                } else {
                    inputElement.parentElement.classList.add('border', 'border-red-500');
                    inputElement.classList.add('text-red-400');
                }
            }

            // Mostrar el resultado final
            resultadoDiv.textContent = `¡Has acertado ${correctas} de 10 preguntas!`;
            if (correctas > 7) {
                resultadoDiv.classList.add('text-green-400');
                resultadoDiv.classList.remove('text-red-400');
            } else {
                resultadoDiv.classList.add('text-red-400');
                resultadoDiv.classList.remove('text-green-400');
            }
        }