import os
from PIL import Image

# Folder containing assets
ASSETS_FOLDER = "./src/assets"

# Output optimized folder
OUTPUT_FOLDER = "./src/assets_optimized"

# Create output folder
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

# Supported image formats
IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png"]

print("\n========== FILE SIZE REPORT ==========\n")

total_before = 0
total_after = 0

for file in os.listdir(ASSETS_FOLDER):

    input_path = os.path.join(ASSETS_FOLDER, file)

    if not os.path.isfile(input_path):
        continue

    file_size_mb = os.path.getsize(input_path) / (1024 * 1024)
    total_before += file_size_mb

    print(f"{file:<30} {file_size_mb:.2f} MB")

    name, ext = os.path.splitext(file)

    # Compress Images
    if ext.lower() in IMAGE_EXTENSIONS:

        try:
            img = Image.open(input_path)

            # Convert PNG/JPG to WEBP
            output_path = os.path.join(
                OUTPUT_FOLDER,
                f"{name}.webp"
            )

            img.save(
                output_path,
                "WEBP",
                quality=75,
                optimize=True
            )

            optimized_size = os.path.getsize(output_path) / (1024 * 1024)
            total_after += optimized_size

            print(
                f"   -> Optimized: {optimized_size:.2f} MB"
            )

        except Exception as e:
            print(f"Error processing {file}: {e}")

    # Copy Videos directly
    elif ext.lower() == ".mp4":

        output_video = os.path.join(OUTPUT_FOLDER, file)

        with open(input_path, "rb") as src:
            with open(output_video, "wb") as dst:
                dst.write(src.read())

        total_after += file_size_mb

print("\n========== SUMMARY ==========\n")

print(f"Total Original Size : {total_before:.2f} MB")
print(f"Total Optimized Size: {total_after:.2f} MB")

print("\nOptimized files saved in:")
print(OUTPUT_FOLDER)
