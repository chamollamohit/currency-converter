# Currency Converter App 💰

This is a simple and intuitive currency converter application built with React. It allows users to convert amounts between different currencies using up-to-date exchange rates fetched from a public API.

---

## Features ✨

- **Real-time Conversion**: Get instant conversion results as you type.
- **Dynamic Currency Options**: The available currency options are fetched dynamically from an API.
- **Swap Functionality**: Easily swap the "From" and "To" currencies with a single button click.
- **Custom Hook**: Uses a custom React hook (`useCurrencyInfo`) to handle API calls and manage currency data.
- **Clean UI**: A user-friendly interface with a clear and responsive design.

---

## Technologies Used 💻

- **React**: The core library for building the user interface.
- **Vite**: A fast front-end build tool that provides an efficient development environment.
- **Tailwind CSS**: A utility-first CSS framework for rapid and custom styling.

---

## Installation and Setup 🚀

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd <project_folder>
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

---

## How It Works ⚙️

The application uses a custom hook named `useCurrencyInfo` to manage all API-related logic. This hook fetches the latest currency exchange rates from the `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/` API.

The main `App.jsx` component uses several `useState` hooks to manage the application's state, including the `amount`, `convertedAmount`, `from`, and `to` currencies. When a user interacts with the app, the state is updated, which triggers a re-render and ensures the UI always reflects the correct values.