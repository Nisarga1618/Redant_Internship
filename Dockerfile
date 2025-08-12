# Use an official Node.js runtime as the base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package.json ./
COPY package-lock.json* ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Compile TypeScript
RUN npm run build

# Create a non-root user and switch to it for security
RUN adduser -D appuser && chown -R appuser:appuser /app
USER appuser

# Expose the port the app runs on
EXPOSE 3000

# Define environment variables (optional, can be overridden at runtime)
ENV NODE_ENV=production
ENV PORT=3000

# Run the application
CMD ["node", "dist/index.js"]