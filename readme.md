# Proyecto: Tipos de SQL JOINs Visuales

Simulador interactivo de consultas SQL con JavaScript, HTML y CSS.
Esta aplicación permite visualizar y aprender cómo funcionan los distintos tipos de JOIN (INNER, LEFT, RIGHT, FULL, CROSS), así como las consultas IN, NOT IN y UNION entre dos tablas de ejemplo (marcas y modelos de autos).

Incluye interfaz visual, datos embebidos y lógica de procesamiento en JavaScript puro. El usuario puede seleccionar distintas operaciones SQL para ver los resultados en tiempo real, tanto en modo original como ordenado, y comprender la diferencia entre cada consulta. Ideal como material didáctico para estudiantes de bases de datos y desarrollo web.

## Características
Simulación de múltiples tipos de consultas SQL (INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN, CROSS JOIN, IN, NOT IN, UNION).

Ejemplo práctico con tablas de marcas y modelos de autos.
Visualización de los resultados sin y con ordenamiento alfabético.
Código JavaScript estructurado y documentado, sin dependencias externas.
Interfaz clara y didáctica optimizada para el aprendizaje de SQL y programación web.

## Uso
Clona el repositorio y abre el index.html en tu navegador.
Selecciona el tipo de consulta SQL para ver cómo varían los resultados.
Explora el código fuente para entender la lógica detrás de cada operación.

## Estructura del Proyecto

- **index.html**: Página principal de la aplicación.
- **styles.module.css**: Estilos CSS para la interfaz.
- **src/**: Código fuente JavaScript y datos.
  - **main.js**: Lógica principal de la aplicación.
  - **datosTablaA** para Marcas y **datosTablaB** (Para Modelos): Datos simulados puede cambiarlos respetando las clave/valor.
  - **assets/**: Imágenes ilustrativas de cada tipo de JOIN.
- **diseños/**: Archivos de diseño y diagramas en formato `.pdn`.
- **readme/**: Imágenes de ayuda y documentación.

## Cómo usar

1. **Instalación**: No requiere instalación, solo abre el proyecto en Visual Studio Code.
2. **Visualización**: Usa la extensión [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) para evitar problemas de CORS y visualizar correctamente los datos.
3. **Interacción**: Haz clic en los botones de JOIN para ver el ejemplo visual, la consulta SQL y la descripción del resultado.

## Requisitos

- Navegador moderno (Chrome, Firefox, Edge, etc.)
- Visual Studio Code recomendado
- Extensión Live Server para evitar errores CORS
## Futuras Acciones
    Este es el level 01, se ira refactorizando y actualizando.

    Level 01 - Legacy ( Tablas en constantes, data local, know how in front )
    Level 02 - React y Express ( Tablas en json, data en back-end sobre json )
    Level 03 - React y Express ( Tablas en Mongo DB, data en back-end sobre Mongoose )
    Level 04 - React y Next Js ( Tablas en Sql, data en back-end sobre bd en vercel )

## Créditos

Desarrollado por **Fernando Martin Gan** - Devs Full Stack 2025, Contacto : **fmgsch@gmail.com**

## Imágenes de ayuda

- [Error CORS](readme/Error%20CORS.jpg)
- [Live Server](readme/Live%20Server.jpg)

## Licencia

Este proyecto es solo para fines educativos.
