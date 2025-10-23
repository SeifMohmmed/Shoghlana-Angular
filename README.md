# Shoghlana-Angular

Shoghlana is a modern, feature-rich frontend for a freelance marketplace, built with Angular 17. It provides a comprehensive platform for clients to post jobs and for freelancers to find work, manage their profiles, and communicate in real-time.

## ✨ Core Features

*   **Dual User Roles**: Separate, tailored experiences for Clients and Freelancers.
*   **Authentication**: Secure user authentication with JWT, including registration, login, and password reset.
*   **Google OAuth 2.0**: Seamless sign-in and registration using Google accounts.
*   **Real-time Chat & Notifications**: Built with SignalR for instant user communication and notifications.
*   **Project & Job Management**:
    *   Clients can post, manage, and complete projects.
    *   Freelancers can browse jobs and submit proposals.
*   **Comprehensive Profiles**:
    *   **Freelancer Profiles**: Showcase skills, work history, and a portfolio of projects.
    *   **Client Profiles**: View job history, completion rates, and an overview.
*   **Advanced Filtering & Search**: Users can easily find projects by category, budget, and keywords.
*   **State Management**: Utilizes NgRx for predictable and robust state management.
*   **Responsive UI**: Styled with a combination of Bootstrap and Tailwind CSS for a modern and responsive design.
*   **Dark Mode**: A user-friendly toggle for switching between light and dark themes.
*   **Internationalization (i18n)**: Support for both English and Arabic languages using `ngx-translate`.

## 📂 Project Structure

The repository is organized into feature modules to ensure a clean and scalable architecture.

*   `/src/app/`
    *   `identity/`: Manages all authentication-related components (Login, Register, Password Reset).
    *   `freelancers/`: Contains components for freelancer profiles, portfolio, and work history.
    *   `client/`: Handles client-specific views, including client profiles.
    *   `project/`: Manages project browsing, details, and project creation.
    *   `job/`: Dedicated module for displaying and filtering available jobs.
    *   `offers/`: Allows freelancers to view and manage their submitted proposals.
    *   `signal-r/`: Includes components for real-time chat functionality.
    *   `Shared/`: A core module containing reusable components (Navbar, Footer), data models, Guards, Interceptors, and shared services.

## 🚀 Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18.x or later)
*   [Angular CLI](https://angular.io/cli) (v17.x or later)
*   A running instance of the [Shoghlana backend API](https://github.com/Shoghlana-Team/Shoghlana-API).

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/seifmohmmed/shoghlana-angular.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd shoghlana-angular
    ```

3.  **Install the dependencies:**
    ```bash
    npm install
    ```

4.  **Configure Environment:**
    Update the `baseURL` in `src/environments/environment.development.ts` to point to your backend API.

    ```typescript
    // src/environments/environment.development.ts
    export const environment = {
      baseURL: 'https://localhost:7029/api/', // Your backend API URL
    };
    ```

5.  **Configure Google Authentication:**
    Update the Google Client ID in `src/app/app.module.ts` with your own to enable Google login.

    ```typescript
    // src/app/app.module.ts
    ...
    provider: new GoogleLoginProvider(
      'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com'
    ),
    ...
    ```

## ⚙️ Available Scripts

### Development Server

Run `npm start` or `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Build

Run `npm run build` or `ng build` to build the project. The build artifacts will be stored in the `dist/shoghlana` directory.

### Serve SSR Build

To run the server-side rendered version of the application after a build, use the following command:

```bash
npm run serve:ssr:Shoghlana
```

This will start a Node.js Express server on `http://localhost:4000`.
