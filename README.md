# WishLink

A Next.js application for creating and sharing personalized wishes with AI-powered features.

## Project Structure

```
wish-link/
├── app/              # Next.js app directory
├── components/       # React components
├── models/          # Database models
├── lib/             # Utility libraries
├── middleware/      # Custom middleware
├── utils/           # Utility functions
├── hooks/           # Custom React hooks
├── context/         # React context
└── public/          # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Configure environment variables in `.env.local`:

```bash
MONGODB_URI=your_mongodb_uri
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
JWT_SECRET=your_jwt_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view in the browser.

### Build for Production

```bash
npm run build
npm start
```

## Features

- User authentication (register, login, logout)
- Create, update, and delete wishes
- AI-powered wish parsing
- Multiple beautiful templates
- Media upload with Cloudinary
- Public wish sharing
- Responsive design with Tailwind CSS

## Technologies Used

- **Next.js** - React framework
- **Tailwind CSS** - Utility-first CSS
- **MongoDB** - Database
- **Cloudinary** - Media hosting
- **React Hooks** - State management

## API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Wishes
- `POST /api/wishes/create` - Create wish
- `PUT /api/wishes/update` - Update wish
- `DELETE /api/wishes/delete` - Delete wish
- `GET /api/wishes/get` - Get user wishes
- `GET /api/wishes/public` - Get public wishes

### Upload & AI
- `POST /api/upload/cloudinary` - Upload media
- `POST /api/ai/parse` - Parse AI input

## License

This project is licensed under the MIT License.
