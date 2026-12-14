import express, {Request, Response} from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'success',
        service: 'API sklepu szachownica!',
        endpoints: ['/api/hello']
    });
});
app.get('/api/hello', (req: Request, res: Response) => {
    res.json({
        message: 'Hello World!',
        timestamp: new Date().toISOString(),
    });
});

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
})