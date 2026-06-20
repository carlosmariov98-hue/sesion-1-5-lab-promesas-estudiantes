console.log("Inicio del laboratorio: Gestión de Promesas y async/await");

async function cargarEmpleados() {
    try {
        const respuesta = await fetch('data/empleados.json');
        const datos = await respuesta.json();
        
        const empleados = datos.empleados; 

        console.log("\nTABLA DE EMPLEADOS");
        console.table(empleados);

        console.log("\nDETALLE DE EMPLEADOS");
        empleados.forEach(empleado => {
            console.log(`Empleado: ${empleado.nombre} ${empleado.apellido} - Cargo: ${empleado.cargo} - Área: ${empleado.area}`);
        });

    } catch (error) {
        console.error("Error cargando el archivo de empleados:", error);
    }
}

async function cargarProductos() {
    try {
        const respuesta = await fetch('data/productos.json');
        const datos = await respuesta.json();
        
        const productos = datos.productos;

        console.log("\nTABLA DE PRODUCTOS");
        console.table(productos);

        console.log("\nESTADO DE INVENTARIO");
        productos.forEach(producto => {
            const estado = producto.stock > 0 ? "Disponible" : "Agotado";
            console.log(`Producto: ${producto.nombre} - Stock: ${producto.stock} - ${estado}`);
        });

    } catch (error) {
        console.error("Error cargando el archivo de productos:", error);
    }
}

async function cargarTodo() {
    try {
        const [respuestaEmpleados, respuestaProductos] = await Promise.all([
            fetch('data/empleados.json'),
            fetch('data/productos.json')
        ]);

        const datosEmpleados = await respuestaEmpleados.json();
        const datosProductos = await respuestaProductos.json();

        const totalEmpleados = datosEmpleados.empleados.length;
        const totalProductos = datosProductos.productos.length;

        console.log("\nRESUMEN FINAL");
        console.log(`Carga exitosa: ${totalEmpleados} empleados y ${totalProductos} productos en total.`);

        let valorInventario = 0;
        datosProductos.productos.forEach(producto => {
            valorInventario += (producto.precio * producto.stock);
        });
        
        console.log(`Valor total del inventario: $${valorInventario}`);

    } catch (error) {
        console.error("Error en la carga(Promise.all):", error);
    }
}

async function iniciarLaboratorio() {
    await cargarEmpleados();
    await cargarProductos();
    await cargarTodo();
}

iniciarLaboratorio();