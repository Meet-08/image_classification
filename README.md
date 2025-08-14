# AI Image Classification Project

A deep learning project that classifies images into 10 categories using a CNN model initially trained on CIFAR-10 dataset and fine-tuned on real-world images.

## 🎯 Project Overview

This project implements an image classification system that can identify objects in the following 10 categories:

- ✈️ Airplane
- 🚗 Automobile
- 🐦 Bird
- 🐱 Cat
- 🦌 Deer
- 🐕 Dog
- 🐸 Frog
- 🐎 Horse
- 🚢 Ship
- 🚛 Truck

## 🧠 Model Architecture

### Initial Training (CIFAR-10)

The model was initially trained on the CIFAR-10 dataset using a Convolutional Neural Network with the following architecture:

```
Sequential Model:
├── Input Layer (32, 32, 3)
├── SeparableConv2D (32 filters, 3x3 kernel, ReLU)
├── BatchNormalization
├── MaxPooling2D (2x2)
├── Dropout (0.2)
├── SeparableConv2D (64 filters, 3x3 kernel, ReLU)
├── BatchNormalization
├── MaxPooling2D (2x2)
├── Dropout (0.2)
├── Flatten
├── Dense (64 units, ReLU)
├── Dense (32 units, ReLU)
└── Dense (10 units, Softmax)
```

**Key Features:**

- Uses SeparableConv2D layers for efficient computation
- BatchNormalization for stable training
- Dropout layers to prevent overfitting
- Optimized with Adam optimizer
- Sparse Categorical Crossentropy loss function

### Fine-Tuning Process

After initial training on CIFAR-10, the model was fine-tuned using real-world images:

1. **Transfer Learning**: Loaded the pre-trained model (`trained_model.h5`)
2. **Layer Freezing**: Froze the first 6 layers to preserve learned features
3. **Fine-Tuning**: Trained only the top layers on custom real-world images
4. **Custom Dataset**: Used images from `images_for_fine_tuning/` folder with 2 samples per class

This approach leverages the feature extraction capabilities learned from CIFAR-10 while adapting to real-world image characteristics.

## 📁 Project Structure

```
├── app.py                      # FastAPI backend server
├── trained_model.h5           # Base model trained on CIFAR-10
├── fine_tuned_model.h5        # Fine-tuned model for production
├── train_model.ipynb          # Model training notebook
├── fine_tuning.ipynb          # Fine-tuning notebook
├── images_for_fine_tuning/    # Custom training images
│   ├── airplane_1.jpg
│   ├── bird_1.jpg
│   ├── cat_1.jpeg
│   └── ... (2 images per class)
├── frontend/                  # Web interface
│   ├── index.html
│   ├── app.js
│   └── style.css

```

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- Virtual environment (recommended)

### Backend Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/Meet-08/image_classification
   cd image_classification
   ```

2. **Start the FastAPI server**

   ```bash
   uvicorn app:app --reload
   ```

   The backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to the frontend directory**

   ```bash
   cd frontend
   ```

2. **Open the web interface**

   - Open `index.html` in your web browser,

## 🖥️ Usage

### Web Interface

1. Open the frontend in your browser
2. Click "Choose Image" to select an image file
3. The selected image will be displayed
4. The model will automatically classify the image and show:
   - Predicted class
   - Confidence percentage

### API Endpoints

#### POST `/predict`

Classifies an uploaded image.

**Request:**

- Method: POST
- Content-Type: multipart/form-data
- Body: image file

**Response:**

```json
{
  "label": "cat",
  "confidence": 87.5
}
```

**Example using curl:**

```bash
curl -X POST "http://localhost:8000/predict" \
     -H "accept: application/json" \
     -H "Content-Type: multipart/form-data" \
     -F "image=@path/to/your/image.jpg"
```

## 🔧 Technical Details

### Backend (FastAPI)

- **Framework**: FastAPI with Python
- **Image Processing**: PIL (Python Imaging Library)
- **ML Framework**: TensorFlow/Keras
- **CORS**: Enabled for cross-origin requests
- **Input**: Images are resized to 32x32 pixels and normalized
- **Output**: JSON response with predicted label and confidence

### Frontend (Vanilla JavaScript)

- **Framework**: Pure HTML/CSS/JavaScript
- **Features**:
  - Real-time image preview
  - Asynchronous API calls
  - Responsive design

### Model Performance

- **Training Dataset**: CIFAR-10 (50,000 training images)
- **Fine-tuning Dataset**: Custom real-world images (20 images)
- **Input Size**: 32x32x3 RGB images
- **Architecture**: CNN with separable convolutions
- **Optimization**: Transfer learning + fine-tuning approach

## 📊 Model Training Process

### Phase 1: Base Training

1. Load CIFAR-10 dataset
2. Normalize pixel values (0-1 range)
3. Train CNN model for 10 epochs
4. Save base model as `trained_model.h5`

### Phase 2: Fine-Tuning

1. Load real-world images from `images_for_fine_tuning/`
2. Preprocess images (resize, normalize)
3. Load pre-trained model
4. Freeze early layers (feature extractors)
5. Train top layers for 5 epochs
6. Save fine-tuned model as `fine_tuned_model.h5`

## 🚧 Development

### Running Notebooks

To experiment with the model training:

1. **Start Jupyter**

   ```bash
   jupyter notebook
   ```

2. **Open notebooks**
   - `train_model.ipynb` - Base model training
   - `fine_tuning.ipynb` - Fine-tuning process

### Adding New Images

To improve the model with new images:

1. Add images to `images_for_fine_tuning/` folder
2. Name them with the pattern: `{class_name}_{number}.{extension}`
   - Example: `cat_3.jpg`, `dog_4.png`
3. Run the fine-tuning notebook
4. Replace `fine_tuned_model.h5` with the new model

## 🔍 API Documentation

When the backend is running, visit `http://localhost:8000/docs` for interactive API documentation powered by Swagger UI.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🐛 Troubleshooting

### Common Issues

1. **"Module not found" error**

   - Ensure virtual environment is activated
   - Install missing dependencies with pip

2. **CORS errors in browser**

   - Backend includes CORS middleware
   - Ensure backend is running on port 8000

3. **Low prediction confidence**

   - Try images similar to CIFAR-10 style
   - Ensure good lighting and clear subject

4. **Model loading errors**
   - Verify `fine_tuned_model.h5` exists
   - Check TensorFlow version compatibility

### Performance Tips

- Use clear, well-lit images for better predictions
- Images should have the main subject prominently featured
- The model works best with images similar to the training data style

---

Built with ❤️ using TensorFlow, FastAPI, and modern web technologies.
