# 🖼️ Image Processing Server

![Version](https://img.shields.io/badge/version-v1.0.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?logo=express)

A robust Node.js + TypeScript backend API for image processing operations, featuring upload handling with [Multer](https://github.com/expressjs/multer) and image manipulation using [Sharp](https://github.com/lovell/sharp).

---

## 🚀 Features

- **Image Upload**: Secure file upload handling with Multer middleware
- **Image Resizing**: High-performance image resizing using Sharp
- **RESTful API**: Clean REST endpoints for all image operations
- **Type Safety**: Full TypeScript implementation with strict type checking
- **File Management**: Organized storage in `/uploads` and `/processed` directories
- **CORS Support**: Cross-origin resource sharing enabled
- **Testing Suite**: Comprehensive test coverage with Jasmine
- **Static File Serving**: Direct access to uploaded and processed images

---

## 📁 Project Structure

```
server/
├── src/
│   ├── middleware/
│   │   ├── services/
│   │   │   ├── imageGetter.ts      # Image retrieval logic
│   │   │   └── imageResizer.ts     # Image processing logic
│   │   └── upload/
│   │       └── imageUploader.ts    # File upload middleware
│   ├── routes/
│   │   ├── services/
│   │   │   ├── getImagesRoute.ts   # GET /api/images
│   │   │   └── resizeRoute.ts      # POST /api/resize
│   │   ├── upload/
│   │   │   └── uploadRoute.ts      # POST /api/upload
│   │   └── main.ts                 # Main router
│   └── server.ts                   # Application entry point
├── uploads/                        # Uploaded images storage
├── processed/                      # Processed images storage
├── package.json
├── tsconfig.json
```

---

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### 1. Clone the Repository

```bash
git clone <your-server-repo-url>
cd image-processing-server
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm start
```

The server will start on `http://localhost:3000`

---

## 📡 API Endpoints

### Upload Image
```http
POST /api/upload
Content-Type: multipart/form-data

Body: image file
```

### Resize Image
```http
POST /api/resize
Content-Type: multipart/form-data

Body: 
- image: file
- width: number
- height: number
```

### Get All Images
```http
GET /api/images
```

### Access Static Files
```http
GET /uploads/{filename}    # Original uploaded images
GET /processed/{filename}  # Processed/resized images
```

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Tests Only (without build)
```bash
npm run jasmine
```

The test suite includes:
- Server endpoint testing
- Image upload functionality
- Image processing operations
- File system operations
- Error handling scenarios

---

## 🔧 Configuration

### TypeScript Configuration
The project uses modern TypeScript with ESNext target and Node.js module resolution. Key settings in `tsconfig.json`:
- Strict type checking enabled
- ES modules support
- Import extensions allowed
- No emit (using tsx for runtime)

### Dependencies

**Production:**
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `multer` - File upload handling
- `sharp` - Image processing

**Development:**
- `typescript` - Type checking
- `tsx` - TypeScript execution
- `jasmine` - Testing framework
- `supertest` - HTTP testing
- Various `@types/*` packages for type definitions

---

## 🚦 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |

---

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server with tsx |
| `npm test` | Build and run tests |
| `npm run jasmine` | Run tests without building |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

**Mostafa Ahmed Mostafa**

---

## 🔗 Related

This server is designed to work with the [Image Processing Client](https://github.com/Omar-Ahmed85/image-processing-client) for a complete full-stack image processing solution.