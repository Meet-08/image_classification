from PIL import Image
from fastapi.params import File
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import io
from tensorflow.keras.models import load_model
from fastapi import FastAPI, UploadFile


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = load_model("fine_tuned_model.h5")
class_names = ["airplane", "automobile", "bird", "cat", "deer", "dog", "frog", "horse", "ship", "truck"]

@app.post("/predict")
async def predict(image: UploadFile = File(...)):
    img = Image.open(io.BytesIO(await image.read())).resize((32, 32))
    arr = np.array(img) / 255.0
    arr = np.expand_dims(arr, axis=0)
    y_prob = model.predict(arr)
    pred_confidence = 100 * np.max(y_prob)
    pred_label = class_names[np.argmax(y_prob)]
    print(f"Predicted: {pred_label} ({pred_confidence:.0f}%)")
    return {
        "label": str(pred_label),
        "confidence": float(pred_confidence)
    }
