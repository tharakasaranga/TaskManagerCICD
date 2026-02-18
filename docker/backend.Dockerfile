# Use official Node image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY server/package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY server .

# Expose port
EXPOSE 5000

# Start server
CMD ["npm", "start"]
