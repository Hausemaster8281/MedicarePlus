# Use Node 20 as base
FROM node:20-slim

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code (will be overwritten by volumes in development)
COPY . .

# Expose port
EXPOSE 5173

# Run command
CMD ["npm", "run", "dev", "--", "--host"]
