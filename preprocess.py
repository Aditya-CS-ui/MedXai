import os
import numpy as np
import pandas as pd
import cv2
from sklearn.model_selection import train_test_split

IMAGE_DIR = "images/"
CSV_PATH  = "metadata.csv"
IMG_SIZE  = 224 

df = pd.read_csv(CSV_PATH)

malignant = ['mel', 'bcc', 'akiec']
df['label'] = df['dx'].apply(lambda x: 1 if x in malignant else 0)


print("Label distribution:")
print(df['label'].value_counts())

images = []
labels = []

for _, row in df.iterrows():
    img_path = os.path.join(IMAGE_DIR, row['image_id'] + '.jpg')
    
    if not os.path.exists(img_path):
        continue  # skip if image not found
    
    img = cv2.imread(img_path)
    img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))  
    img = img / 255.0                             
    
    images.append(img)
    labels.append(row['label'])

images = np.array(images, dtype=np.float32)
labels = np.array(labels)

print(f"\nTotal images loaded: {len(images)}")
print(f"Image shape: {images[0].shape}")

X_train, X_test, y_train, y_test = train_test_split(
    images, labels, test_size=0.2, random_state=42, stratify=labels
)

print(f"\nTraining samples: {len(X_train)}")
print(f"Testing samples:  {len(X_test)}")
np.save("X_train.npy", X_train)
np.save("X_test.npy",  X_test)
np.save("y_train.npy", y_train)
np.save("y_test.npy",  y_test)

print("\n✅ Preprocessing complete! Files saved.")