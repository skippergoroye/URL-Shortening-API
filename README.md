# URL Shortener API

A simple RESTful API for shortening long URLs built with NestJS, TypeORM, and Supabase PostgreSQL.

## Endpoints

### 1. Create a Short URL
Generates a 6-character short code for a given valid URL.

* **URL**: `/urls`
* **Method**: `POST`
* **Body Format**: JSON
* **Request Body**:
  ```json
  {
    "originalUrl": "https://www.example.com/very/long/url..."
  }
  ```
* **Success Response**: `201 Created`
  ```json
  {
    "message": "Short URL created successfully",
    "data": {
      "originalUrl": "https://www.example.com/very/long/url...",
      "shortCode": "abc123",
      "id": "uuid",
      "clicks": 0,
      "createdAt": "2023-11-20T12:00:00.000Z",
      "updatedAt": "2023-11-20T12:00:00.000Z"
    }
  }
  ```

### 2. Retrieve Original URL (Redirect)
Takes a `shortCode`, increments the number of clicks, and redirects the user to the original URL.

* **URL**: `/urls/:shortCode`
* **Method**: `GET`
* **Params**:
  * `shortCode`: The generated 6-character code.
* **Success Response**: `302 Found` (Redirects directly to `originalUrl`)
* **Error Response**: `404 Not Found` (If `shortCode` does not exist in DB)

### 3. Update a Short URL
Updates the original URL associated with an existing short code.

* **URL**: `/urls/:shortCode`
* **Method**: `PATCH`
* **Params**:
  * `shortCode`: The generated 6-character code.
* **Body Format**: JSON
* **Request Body**:
  ```json
  {
    "originalUrl": "https://www.new-example.com"
  }
  ```
* **Success Response**: `200 OK`
  ```json
  {
    "message": "Short URL updated successfully",
    "data": { ... }
  }
  ```

### 4. Delete a Short URL
Deletes an existing short URL based on its code.

* **URL**: `/urls/:shortCode`
* **Method**: `DELETE`
* **Params**:
  * `shortCode`: The generated 6-character code.
* **Success Response**: `200 OK`
  ```json
  {
    "message": "Short URL deleted successfully"
  }
  ```
* **Error Response**: `404 Not Found` (If `shortCode` does not exist in DB)

### 5. Get Statistics
Retrieves statistics for a specific short URL including access count (clicks).

* **URL**: `/urls/:shortCode/stats`
* **Method**: `GET`
* **Params**:
  * `shortCode`: The generated 6-character code.
* **Success Response**: `200 OK`
  ```json
  {
    "message": "Statistics retrieved successfully",
    "data": {
      "id": "uuid...",
      "originalUrl": "https://www.example.com...",
      "shortCode": "abc123",
      "clicks": 5,
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
  ```
* **Error Response**: `404 Not Found` (If `shortCode` does not exist in DB)
