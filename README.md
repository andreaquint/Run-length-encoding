# Run-Length Encoding (RLE) & CLI Data Compression Tool

Este repositorio contiene una implementación del algoritmo de compresión y descompresión de datos sin pérdida conocido como Run-Length Encoding (RLE), integrado dentro de una herramienta de interfaz de línea de comandos (CLI) desarrollada en Node.js.

El proyecto demuestra habilidades en lógica algorítmica, manipulación de cadenas de texto, manejo del sistema de archivos del sistema operativo (I/O asíncrono) y construcción de herramientas de automatización de terminal.

## Tecnologías Utilizadas

* **Entorno de ejecución:** Node.js (Módulo nativo `fs`)
* **Procesamiento de CLI:** `yargs`
* **Lenguaje:** JavaScript (ES6+)

## Principios de Ingeniería y Algoritmos

### 1. Algoritmo de Compresión (`encoding`)
* **Mecanismo:** Identifica secuencias consecutivas de caracteres idénticos y las reemplaza por la cantidad de repeticiones seguida del carácter representativo.
* **Complejidad Temporal:** O(n), donde `n` es la longitud de la cadena. Recorre la estructura en una sola iteración sin bucles anidados.

### 2. Algoritmo de Descompresión (`decoding`)
* **Mecanismo:** Analiza la cadena comprimida extrayendo dinámicamente secuencias numéricas mediante validación de tipos (`isNaN`), permitiendo procesar frecuencias de múltiples dígitos (ej. `12A`).
* **Manejo de Excepciones:** Incluye validaciones defensivas para detectar estructuras sintácticas malformadas en el archivo de entrada.

### 3. Persistencia e I/O Asíncrono
* Utiliza el módulo `fs` de Node.js (`fs.readFile` y `fs.writeFile`) para manipular archivos en el disco de manera no bloqueante, optimizando la ejecución en segundo plano.

## Instalación y Configuración

1. Clone el repositorio en su entorno local:
   ```bash
   git clone [https://github.com/andreaquint/Run-length-encoding.git](https://github.com/andreaquint/Run-length-encoding.git)
   cd Run-length-encoding

