# Store Angular APP

This project is an Angular-based frontend for managing and displaying store products. It fetches data from an API and uses a temporary cache to improve performance.


## Features

- Display a list of products with search and pagination support.
- View detailed product information in a modal, including units, images, and additional details.
- Temporary caching of pages and product details to reduce API calls and improve speed.
- Logout system with confirmation dialog.
- Uses Angular Material components for paginator .
- Currency and percentage formatting using Angular pipes.


## Project Structure

### Services

- StoreService
  Handles API calls and caching:
  - Fetches a page of products with a 5-minute cache.
  - Fetches detailed product information with a 5-minute cache.
  - Handles login/logout functionality and retrieving the authentication token.

### Components

1. StoreComponent  
  - Displays a table of products with pagination.
  - Handles product selection to open the detail modal.
  
2. ItemComponent  
  - Standalone component to display product details in a modal.
  - Shows product units, prices, quantities, images, and additional information.



## Caching

- pageCache: Stores pages of products temporarily.
- itemCache: Stores individual product details temporarily.
- Expiry is set to 5 minutes, reducing repeated API requests and improving performance.


## Running the Project

1. Install dependencies:
npm install
2. Serve the project locally:

ng serve

3. Open the browser at:

http://localhost:4200
