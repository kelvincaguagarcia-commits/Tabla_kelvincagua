  $(document).ready(function () {

            let contador = 3;

            // AGREGAR FILA
            $("#btnAgregar").click(function () {

                let nombre = $("#nombre").val();
                let cedula = $("#cedula").val();
                let correo = $("#correo").val();
                let direccion = $("#direccion").val();

                if (nombre === "" || cedula === "" || correo === "" || direccion === "") {
                    alert("Complete todos los campos");
                    return;
                }

                let fila = `
                    <tr>
                        <th>${contador}</th>
                        <td>${nombre}</td>
                        <td>${cedula}</td>
                        <td>${correo}</td>
                        <td>${direccion}</td>
                        <td>
                            <button class="btn btn-danger btn-sm btnEliminar">Eliminar</button>
                        </td>
                    </tr>
                `;

                $("#tablaDatos").append(fila);

                contador++;

                // Limpiar formulario
                $("#nombre").val("");
                $("#cedula").val("");
                $("#correo").val("");
                $("#direccion").val("");

            });

            // ELIMINAR FILA
            $(document).on("click", ".btnEliminar", function () {
                $(this).closest("tr").remove();
            });

        });