# Use official Node.js LTS image
FROM node:20

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source code
COPY . .

# Expose port (default 3000)
EXPOSE 3000

# load jokes to the database
RUN npm run load-jokes

# Start the server
CMD ["npm", "start"]