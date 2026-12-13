# Document Verification Management System

## About the Project

I developed this project using the MERN stack. The main purpose of this application is to make document management easier.

In this application, an admin can log in, upload documents, view document details and check their verification status. The admin can also approve or reject documents.

I selected this project because document verification is a common process in colleges and organizations, and I wanted to build a simple application to manage it.

## Technologies Used

- MongoDB – To store document details.
- Express.js – To create backend APIs.
- React.js – To develop the user interface.
- Node.js – To run the backend server.
- JWT – For authentication.
- Multer – For document uploads.
- Axios – To connect frontend with backend.
- HTML and CSS – For designing the application.

## Features

- Admin login.
- Add and manage document details.
- Upload documents.
- View uploaded documents.
- Download documents.
- Approve or reject documents.
- Search and filter document records.

## How the Project Works

First, the admin logs into the application. After login, the admin can view the dashboard and document details.

The admin can upload a document and check the uploaded information. After reviewing the document, the admin can change its status to Approved or Rejected.

The document information is stored in MongoDB, and the frontend communicates with the backend using APIs.

## Project Structure

```text
document-verification-system
│
├── backend
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── uploads
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── services
│   │   └── assets
│   └── package.json
│
└── README.md
```

## How to Run the Project

### Backend

Open the terminal and run:

```bash
cd backend
npm install
npm run dev
```

### Frontend

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Make sure MongoDB is running and the required environment variables are configured in the backend `.env` file.

Then open the frontend URL shown in the terminal.

## Demo Login Credentials

You can use the following test account to log in and explore the application.

- Email: admin@example.com
- Password: AdminTest@123

These credentials are provided for assessment and testing purposes only.

## Testing

During development, I checked the following features:

- Admin login.
- Uploading a document.
- Viewing and downloading a document.
- Approving and rejecting a document.

I also reviewed the backend APIs and checked possible error cases. Additional testing is still needed for some edge cases.

## My Experience Using Code0

I used the Code0 VS Code extension during development to understand and review my code.

The following are some activities where I used it:

1. **Understanding backend code:** I provided my document routes code to Code0 and used its explanation to understand middleware, routes and API operations.

2. **Code review:** I used Code0 to identify possible issues in my backend code and understand areas that needed improvement.

3. **Performance suggestions:** I asked Code0 for suggestions to improve database queries and API performance.

4. **API testing ideas:** I used Code0 to understand what test cases should be checked for successful and unsuccessful API requests.

5. **API documentation:** I used Code0 to understand the API methods, endpoints and expected responses.

I reviewed the suggestions and compared them with my code. I also tested the main application features independently.

## Future Improvements

In the future, I would like to add:

- More security checks for document access.
- Better file validation.
- Pagination for document records.
- Automated testing.
- Improved error handling.

## Live Demo

- Frontend (Vercel): https://document-verification-system-o6fqg74z0.vercel.app/

- Backend API (Render): https://document-verification-system-r69v.onrender.com

## GitHub Repository

https://github.com/satyasripravalika/document-verification-system

## Conclusion

Through this project, I got practical experience with React, Node.js, Express.js and MongoDB. I also learned how frontend and backend communicate through REST APIs and how to manage uploaded documents.
