"""
=============================================================================
TABLA DINÁMICA CON VALORES DE TEXTO EN EXCEL
=============================================================================
Problema: Excel no permite usar texto en el área de "Valores" de una tabla
dinámica. Solo acepta números (suma, media, recuento...).

Solución: construir la tabla pivotada con Python (pandas + openpyxl) y
escribirla directamente en una nueva hoja del Excel original.

Librerías necesarias (instalar si no las tienes):
    pip install pandas openpyxl
=============================================================================
"""

import pandas as pd
from openpyxl import load_workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side


# =============================================================================
# CONFIGURACIÓN — adapta estas variables a tu fichero
# =============================================================================

FICHERO_ENTRADA  = 'tabla-escan_os.xlsx'   # Ruta al Excel original
FICHERO_SALIDA   = 'output.xlsx'            # Ruta del Excel resultante
HOJA_DATOS       = None                     # None = primera hoja; o pon 'Hoja1'
NOMBRE_HOJA_PIVOT = 'Tabla Dinámica'        # Nombre de la hoja que se creará

COLUMNA_FILAS    = 'Partido'               # Columna que irá a las FILAS
COLUMNA_COLUMNAS = 'Provincia'             # Columna que irá a las COLUMNAS
COLUMNA_VALORES  = 'Escaños'              # Columna con el TEXTO que quieres mostrar

# Colores opcionales por categoría de fila (formato hex sin #)
# Si un valor no aparece aquí, se usará el color por defecto
COLORES_FILAS = {
    'PP':            'D4E6F1',  # Azul claro
    'PSOE':          'FADBD8',  # Rojo claro
    'Vox':           'D5F5E3',  # Verde claro
    'Por Andalucía': 'FEF9E7',  # Amarillo claro
    'Adelante':      'F5EEF8',  # Morado claro
    'SALF':          'FDFEFE',  # Blanco
}
COLOR_FILA_DEFAULT = 'F2F3F4'   # Gris claro para partidos no definidos arriba


# =============================================================================
# PASO 1 — Leer el Excel en un DataFrame de pandas
# =============================================================================

# sheet_name=None lee TODAS las hojas; con un nombre o índice lee solo una.
# dtype=str fuerza que todo se lea como texto, evitando que pandas convierta
# números o fechas automáticamente.
df = pd.read_excel(FICHERO_ENTRADA, sheet_name=HOJA_DATOS)


# =============================================================================
# PASO 2 — Limpiar los datos (ajusta según tu fichero)
# =============================================================================

# En este caso las celdas tenían caracteres nulos (_x0000_) incrustados.
# str.replace() elimina ese patrón; str.strip() quita espacios sobrantes.
# Si tu fichero no tiene este problema, puedes eliminar estas líneas.
df[COLUMNA_COLUMNAS] = (df[COLUMNA_COLUMNAS]
                        .str.replace(r'_x0000_', '', regex=True)
                        .str.strip())
df[COLUMNA_FILAS]   = df[COLUMNA_FILAS].str.strip()

# Convertir la columna de valores a texto y limpiar espacios
df[COLUMNA_VALORES] = df[COLUMNA_VALORES].astype(str).str.strip()


# =============================================================================
# PASO 3 — Construir la tabla pivotada
# =============================================================================

# pivot_table reorganiza el DataFrame:
#   index    → qué columna se convierte en filas
#   columns  → qué columna se convierte en columnas
#   values   → qué valor aparece en cada celda
#   aggfunc  → cómo agregar si hay varios valores por celda
#
# La clave para texto: aggfunc='first' simplemente toma el primer valor
# que encuentre, en lugar de intentar sumar o promediar. Otras opciones:
#   'last'       → toma el último valor
#   lambda x: x  → lista todos los valores (si puede haber más de uno)
pivot = df.pivot_table(
    index=COLUMNA_FILAS,
    columns=COLUMNA_VALORES,   # ← ojo, aquí va COLUMNA_VALORES en pivot_table
    values=COLUMNA_VALORES,
    aggfunc='first'
)

# Forma alternativa más directa con pivot() (sin agregación):
# Úsala si sabes que cada combinación fila+columna es única.
pivot = df.pivot(
    index=COLUMNA_FILAS,
    columns=COLUMNA_COLUMNAS,
    values=COLUMNA_VALORES
)

# Convertir el índice (Partido) a columna normal para escribirlo más fácil
pivot = pivot.reset_index()

# Renombrar el eje de columnas para quitar el nombre que pandas pone
pivot.columns.name = None


# =============================================================================
# PASO 4 — Definir estilos para el Excel
# =============================================================================

# — Cabecera (primera fila) —
estilo_cabecera_fondo = PatternFill('solid', start_color='1F4E79')  # Azul oscuro
estilo_cabecera_fuente = Font(bold=True, color='FFFFFF', name='Arial', size=10)

# — Primera columna (nombre del partido) —
estilo_fila_fuente = Font(bold=True, color='FFFFFF', name='Arial', size=10)
estilo_fila_fondo  = PatternFill('solid', start_color='2E86C1')     # Azul medio

# — Celdas de datos —
estilo_celda_fuente = Font(name='Arial', size=10)

# — Alineación centrada —
centrado = Alignment(horizontal='center', vertical='center')

# — Borde fino en todas las celdas —
linea_fina = Side(style='thin', color='BFBFBF')
borde = Border(
    left=linea_fina, right=linea_fina,
    top=linea_fina,  bottom=linea_fina
)


# =============================================================================
# PASO 5 — Abrir el Excel original y crear la hoja de resultados
# =============================================================================

wb = load_workbook(FICHERO_ENTRADA)

# Si la hoja ya existe de una ejecución anterior, la eliminamos para recrearla
if NOMBRE_HOJA_PIVOT in wb.sheetnames:
    del wb[NOMBRE_HOJA_PIVOT]

ws = wb.create_sheet(NOMBRE_HOJA_PIVOT)

columnas = list(pivot.columns)  # ['Partido', 'ALMERÍA', 'CÁDIZ', ...]


# =============================================================================
# PASO 6 — Escribir la fila de cabecera
# =============================================================================

for col_idx, nombre_col in enumerate(columnas, start=1):
    celda = ws.cell(row=1, column=col_idx, value=nombre_col)
    celda.fill   = estilo_cabecera_fondo
    celda.font   = estilo_cabecera_fuente
    celda.alignment = centrado
    celda.border = borde

ws.row_dimensions[1].height = 22   # Altura de la fila de cabecera


# =============================================================================
# PASO 7 — Escribir las filas de datos
# =============================================================================

for fila_idx, fila in pivot.iterrows():
    # En Excel la fila 1 es la cabecera, así que empezamos en la 2
    excel_fila = fila_idx + 2

    # Color de fondo según el partido (primera columna)
    partido = fila[COLUMNA_FILAS]
    hex_color = COLORES_FILAS.get(partido, COLOR_FILA_DEFAULT)
    fondo_datos = PatternFill('solid', start_color=hex_color)

    for col_idx, nombre_col in enumerate(columnas, start=1):
        valor = fila[nombre_col]

        # pandas representa los valores vacíos como 'nan' al convertir a str
        if str(valor) == 'nan':
            valor = '-'

        celda = ws.cell(row=excel_fila, column=col_idx, value=valor)
        celda.alignment = centrado
        celda.border    = borde

        if col_idx == 1:
            # Primera columna: nombre del partido con fondo azul
            celda.fill = estilo_fila_fondo
            celda.font = estilo_fila_fuente
        else:
            # Resto de columnas: color según el partido
            celda.fill = fondo_datos
            celda.font = estilo_celda_fuente


# =============================================================================
# PASO 8 — Ajustar anchos de columna y guardar
# =============================================================================

# Primera columna (Partido) más ancha; el resto igual
ws.column_dimensions['A'].width = 16
for col_idx in range(2, len(columnas) + 1):
    letra = ws.cell(row=1, column=col_idx).column_letter
    ws.column_dimensions[letra].width = 12

wb.save(FICHERO_SALIDA)

print(f"✓ Tabla dinámica creada en '{FICHERO_SALIDA}' → hoja '{NOMBRE_HOJA_PIVOT}'")
