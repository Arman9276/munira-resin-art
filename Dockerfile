
# Use Node.js 26
FROM node:26-bookworm-slim

# Set working directory
WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application source code
COPY . .

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Build Next.js application

# Temporary URL for Next.js build
RUN DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app_db npm run build

# Expose application port
EXPOSE 3000

# Start application
CMD ["npm", "run", "start"]
