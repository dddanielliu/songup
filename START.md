# Getting Started with SongUp

This document provides instructions on how to set up and run the SongUp project on your own server.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

-   [Node.js](https://nodejs.org/) (v22.x or later)
-   [Bun](https://bun.sh/) (v1.2.19 or later)
-   [Python](https://www.python.org/) (v3.x)

## Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/songup.git
    cd songup
    ```

2.  **Install Node.js dependencies:**

    Use Bun to install the required Node.js packages.

    ```bash
    bun install
    ```

3.  **Install Python dependencies:**

    Install the required Python packages using pip.

    ```bash
    pip3 install --break-system-packages -r requirements.txt
    ```

## Running the Development Server

To run the application in a development environment, you can use the `dev` script, which concurrently starts the Next.js frontend and the Flask backend.

```bash
bun run dev
```

This will:

-   Start the Next.js development server at [http://localhost:3000](http://localhost:3000).
-   Start the Flask development server at [http://localhost:5328](http://localhost:5328).

The Next.js application is configured to proxy requests from `/flask` to the Flask server, so you can access the backend APIs through the Next.js server.

## Convex Backend

This project uses [Convex](https://www.convex.dev/) for its real-time backend.

### Setup

1.  **Create a Convex account:**

    If you don't have one already, sign up for a free Convex account at [www.convex.dev](https://www.convex.dev/).

2.  **Initialize Convex:**

    Run the following command to initialize Convex for your project:

    ```bash
    npx convex dev
    ```

    This command will:
    - Link your project to a Convex backend project.
    - Guide you through creating a new project if you don't have one.
    - Deploy your backend functions and schema from the `src/convex` directory.
    - Generate the necessary client configuration.

    **Note:** The first time you run `npx convex dev`, it will create a `.env.local` file with your Convex project's URL. This file should not be committed to version control.

## Building for Production

To build the application for production, use the `build` script:

```bash
bun run build
```

This will create an optimized build of the Next.js application in the `.next` directory.

To run the production server, use the `start` script:

```bash
bun run start
```

This will start the Next.js production server at [http://localhost:3000](http://localhost:3000).

**Note:** In a production environment, you will need to have a process manager (like `pm2` or `systemd`) to keep the Next.js and Flask servers running. The Flask server would need to be run separately.
