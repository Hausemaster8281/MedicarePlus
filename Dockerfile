# Use Python 3.7 because tensorflow 2.1.0 and scikit-learn 0.21.3 require older python
FROM python:3.7-slim

# Set working directory
WORKDIR /app

# Install system dependencies if needed (e.g. for opencv if not headless, but we use headless)
# We might need build tools for older packages
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first to leverage cache
COPY backend/requirements.txt /app/backend/requirements.txt

# Install python dependencies
RUN pip install --no-cache-dir -r /app/backend/requirements.txt

# Copy backend code (includes AI_models, Python Notebooks, Testing Data)
COPY backend /app/backend

# Set working directory to backend to run uvicorn
WORKDIR /app/backend

# Expose port
EXPOSE 8000

# Run command
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
