function cargarSelects(){
            const selects = document.getElementsByTagName("select");
            for ( let i = 0; i<selects.length; i++){
                for(let j =0; j<25; j++){
                    const option = document.createElement("option");
                    option.value = j;
                    option.textContent = j;
                    selects[i].appendChild(option);
                }
            }
        }

        function convertirMayus(textarea){
            textarea.value = textarea.value.toUpperCase();
        }
        // Permitir solo letras de la A-Z alfabeto ingles, espacio " ", enter(salto de renglon), backspace (Eliminar).
        function validarContenido(event){
            const keyCode = event.keyCode || event.which;
            const tecla = String.fromCharCode(keyCode); 
            if (!/^[A-Z]$/.test(tecla) && keyCode !== 32 && keyCode !== 13 && keyCode !== 8){
                event.preventDefault();
            }
        }

        function encriptar(){
            var mensaje = document.getElementById("txtAreaEncript").value;
            var salida = "";
            var k = 1;
            for (let i = 0; i<mensaje.length ;i++){
                if (mensaje.charCodeAt(i) !== 32 && mensaje.charCodeAt(i) !== 13){

                    var letra = mensaje.charCodeAt(i);
                    var movimiento = parseInt(document.getElementById("key"+ k++).value);

                    if ((letra + movimiento) > 90) salida += String.fromCharCode(letra + movimiento - 26);
                    else salida += String.fromCharCode(letra + movimiento);
                    
                    if (k == 7) k = 1;
                }
                else salida += String.fromCharCode(mensaje.charCodeAt(i));
            }
            document.getElementById("txtAreaEncripted").value = salida;
        }

        function ejemplo(){
            document.getElementById("txtAreaEncript").value = "HOLA MUNDO COMO ESTAS";
            document.getElementById("key1").value = "1";
            document.getElementById("key2").value = "2";
            document.getElementById("key3").value = "3";
            document.getElementById("key4").value = "4";
            document.getElementById("key5").value = "5";
            document.getElementById("key6").value = "6";

        }

        function guardar(){
            const textarea = document.getElementById('txtAreaEncripted');
            const textToSave = textarea.value;
            const filename = 'mensaje_encriptado.txt';

            // Create a Blob object
            const blob = new Blob([textToSave], { type: 'text/plain' });

            // Create a URL for the Blob
            const url = URL.createObjectURL(blob);

            // Create a temporary link element
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;

            // Append the link to the body (not visible)
            document.body.appendChild(a);

            // Programmatically click the link to trigger download
            a.click();

            // Clean up: remove the link and revoke the URL
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

        }

        function guardarKeys(){
            const keys = `${document.getElementById("key1").value}
${document.getElementById("key2").value}
${document.getElementById("key3").value}
${document.getElementById("key4").value}
${document.getElementById("key5").value}
${document.getElementById("key6").value}`;

            
            const textToSave = keys;
            const filename = 'keys.txt';
            // Create a Blob object
            const blob = new Blob([textToSave], { type: 'text/plain' });

            // Create a URL for the Blob
            const url = URL.createObjectURL(blob);

            // Create a temporary link element
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;

            // Append the link to the body (not visible)
            document.body.appendChild(a);

            // Programmatically click the link to trigger download
            a.click();

            // Clean up: remove the link and revoke the URL
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
                            
        }