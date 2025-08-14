const imageInput = document.getElementById("imageInput");
const imageContainer = document.getElementById("imageContainer");
const prediction = document.getElementById("prediction");
const backendUrl = "http://localhost:8000/predict";

imageInput.addEventListener("change", function (event) {
  const file = event.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = async function (e) {
      imageContainer.innerHTML = `<img src="${e.target.result}" alt="Uploaded image">`;
      imageContainer.classList.add("has-image");

      prediction.innerHTML = '<span class="loading"></span>Analyzing image...';

      try {
        const result = await classifyImage(file);
        prediction.innerHTML = `Prediction: ${
          result.label
        } (Confidence: ${result.confidence.toFixed(1)}%)`;
      } catch (err) {
        prediction.innerHTML = "Prediction failed.";
      }
    };

    reader.readAsDataURL(file);
  }
});

async function classifyImage(imageFile) {
  try {
    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await fetch(backendUrl, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Prediction failed");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error classifying image:", error);
    throw error;
  }
}

imageContainer.addEventListener("click", function () {
  if (!imageContainer.classList.contains("has-image")) {
    imageInput.click();
  }
});
