import express from 'express';
import cors from 'cors';
import mainRoute from './routes/main.ts';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

app.use('/api', mainRoute);
app.use('/processed', express.static('processed'));
app.use('/uploads', express.static('uploads'));

app.listen(port, () => {
	console.log(`Server is running on: http://localhost:${port}`);
});

export default app;
