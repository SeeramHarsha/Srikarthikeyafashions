# Use Node.js 20 LTS as the base image
FROM node:20-slim

# Create and set the working directory
WORKDIR /usr/src/app

# Copy package files and install production dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Copy the rest of the application code (including the built 'dist' folder)
COPY . .

# Expose the port the app runs on (Cloud Run defaults to 8080)
EXPOSE 8080

# Command to run the application
CMD [ "npm", "start" ]
