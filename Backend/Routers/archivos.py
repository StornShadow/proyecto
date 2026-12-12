import os
import shutil
import uuid
from fastapi import APIRouter, HTTPException, UploadFile, File

router = APIRouter(prefix="/api", tags=["Archivos"])
CARPETA_UPLOADS = "uploads"

@router.post("/subir-imagen")
async def subir_imagen(archivo: UploadFile = File(...)):
    ext = os.path.splitext(archivo.filename)[1].lower()
    if ext not in [".jpg", ".jpeg", ".png", ".webp"]:
        raise HTTPException(status_code=400, detail="Formato no permitido. Usa JPG, PNG o WEBP.")

    nombre_archivo = f"{uuid.uuid4().hex}{ext}"
    ruta_guardado = os.path.join(CARPETA_UPLOADS, nombre_archivo)

    with open(ruta_guardado, "wb") as buffer:
        shutil.copyfileobj(archivo.file, buffer)

    return {"url": f"http://localhost:8000/uploads/{nombre_archivo}"}