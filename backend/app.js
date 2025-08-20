import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes.js'
import passport from './config/passport.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(passport.initialize());

app.get('/', (req, res) => {
    res.send("Api is running...");
});

app.use('/auth', authRoutes);

export default app;


