import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

# 1. Los routers que ya tenías:
from Routers.auth import router as router_auth
from Routers.repuestos import router as router_repuestos
from Routers.pedidos import router as router_pedidos

# 2. 👇 AGREGAR LOS 3 NUEVOS:
from Routers.archivos import router as router_archivos, CARPETA_UPLOADS
from Routers.inventario import router as router_inventario
from Routers.dashboard import router as router_dashboard

app = FastAPI(title="Servidor API Repuestos")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. 👇 AGREGAR CARPETA FÍSICA DE FOTOS:
if not os.path.exists(CARPETA_UPLOADS):
    os.makedirs(CARPETA_UPLOADS)
app.mount("/uploads", StaticFiles(directory=CARPETA_UPLOADS), name="uploads")

# 4. Incluir routers anteriores:
app.include_router(router_auth)
app.include_router(router_repuestos)
app.include_router(router_pedidos)

# 5. 👇 INCLUIR LOS 3 NUEVOS:
app.include_router(router_archivos)
app.include_router(router_inventario)
app.include_router(router_dashboard)

@app.get("/")
def inicio():
    return {"mensaje": "Servidor funcionando correctamente"}