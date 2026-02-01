# This Dockerfile builds a self-contained image that
# automatically deploys your Convex backend.

# Start from the bun base image
FROM oven/bun:1 AS dev

WORKDIR /app

# Copy package manager files
COPY package.json bun.lockb* ./ 

# Install dependencies
RUN bun install

# Copy the rest of the source code
COPY . .

# Use the deploy key to run `convex deploy`.
# This command will deploy your functions and create a .env.local file.
RUN --mount=type=secret,id=CONVEX_DEPLOY_KEY,env=CONVEX_DEPLOY_KEY \
    bunx convex deploy

# Expose the port for Next.js
EXPOSE 3000
CMD ["bun", "run", "next-dev"]
# The command to run the app will be provided by docker-compose.

FROM dev AS prod

# RUN bun install --production
RUN bun run build
CMD ["bun", "run", "start"]
