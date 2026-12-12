import pyodbc

# CONFIGURACIÓN DE CONEXIÓN:
# Si usas autenticación SQL con usuario 'sa' y contraseña:
CONN_STR = (
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=localhost\\SQLEXPRESS;"
    "DATABASE=TiendaRepuestosv;"
    "UID=sa;"
    "PWD=12345;"
    "TrustServerCertificate=yes;"
)
# NOTA: Si usas Autenticación de Windows en lugar de 'sa', usa esta línea:
# CONN_STR = "DRIVER={ODBC Driver 17 for SQL Server};SERVER=localhost;DATABASE=TiendaMotosDB;Trusted_Connection=yes;TrustServerCertificate=yes;"

def get_connection():
    return pyodbc.connect(CONN_STR)

# Si otros archivos importan get_connection, esto evita que fallen:
