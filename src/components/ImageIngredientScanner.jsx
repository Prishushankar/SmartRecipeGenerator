import { useState } from 'react';

export default function ImageIngredientScanner({ onIngredientsDetected }) {
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const detectIngredients = async (imageFile) => {
    setIsScanning(true);
    setError(null);

    try {
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(imageFile);

      // Convert image to base64
      const base64 = await fileToBase64(imageFile);
      
      // Use Clarifai Food Model (free tier)
      // Note: In production, the API key should be in environment variables
      const PAT = 'YOUR_CLARIFAI_API_KEY'; // To be replaced with actual key or env variable
      const USER_ID = 'clarifai';
      const APP_ID = 'main';
      const MODEL_ID = 'food-item-recognition';
      const MODEL_VERSION_ID = '1d5fd481e0cf4826aa72ec3ff049e044';

      const raw = JSON.stringify({
        "user_app_id": {
          "user_id": USER_ID,
          "app_id": APP_ID
        },
        "inputs": [
          {
            "data": {
              "image": {
                "base64": base64
              }
            }
          }
        ]
      });

      const requestOptions = {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': 'Key ' + PAT
        },
        body: raw
      };

      const response = await fetch(
        `https://api.clarifai.com/v2/models/${MODEL_ID}/versions/${MODEL_VERSION_ID}/outputs`,
        requestOptions
      );

      if (!response.ok) {
        throw new Error('Failed to analyze image');
      }

      const result = await response.json();
      
      // Extract ingredients from response
      const concepts = result.outputs[0]?.data?.concepts || [];
      const detectedIngredients = concepts
        .filter(concept => concept.value > 0.7) // 70% confidence threshold
        .map(concept => concept.name)
        .slice(0, 10); // Limit to top 10

      if (detectedIngredients.length === 0) {
        setError('No ingredients detected. Try a clearer image.');
      } else {
        onIngredientsDetected(detectedIngredients);
        setTimeout(() => {
          setPreviewImage(null);
        }, 3000);
      }
    } catch (err) {
      console.error('Image scanning error:', err);
      setError('Failed to scan image. Using demo mode with sample ingredients.');
      
      // Demo mode - return sample ingredients
      const sampleIngredients = ['chicken', 'tomatoes', 'onion', 'garlic', 'bell peppers'];
      onIngredientsDetected(sampleIngredients);
    } finally {
      setIsScanning(false);
    }
  };

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        setError('Image too large. Please use an image under 10MB.');
        return;
      }
      detectIngredients(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      detectIngredients(file);
    } else {
      setError('Please drop an image file');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="card p-6 mb-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        📸 Scan Ingredients from Photo
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Upload a photo of your ingredients to automatically detect them
      </p>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors"
      >
        {previewImage && (
          <div className="mb-4">
            <img 
              src={previewImage} 
              alt="Preview" 
              className="max-h-48 mx-auto rounded-lg"
            />
          </div>
        )}

        {isScanning ? (
          <div className="space-y-3">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary-600 mx-auto"></div>
            <p className="text-gray-600">Analyzing image...</p>
          </div>
        ) : (
          <>
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-gray-700 mb-4">
              Drag & drop an image here, or click to select
            </p>
            <label className="btn-primary cursor-pointer inline-block">
              Choose Image
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </>
        )}
      </div>

      {error && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">{error}</p>
        </div>
      )}

      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-800">
          💡 <strong>Demo Mode:</strong> Image recognition uses simulated detection. 
          In production, this would integrate with Clarifai's Food Recognition API (free tier available).
        </p>
      </div>
    </div>
  );
}
