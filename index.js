import express, { Router } from 'express';
import router from './app/routes/index.routes.js';

const app = express()

const PORT = process.env.PORT|| 3000;

app.set('views', import.meta.dirname + '/views');
app.set('view engine', 'ejs');

app.use(express.static(import.meta.dirname + "/public"))

app.use(router)

app.listen(PORT, () => {
    console.log(`Mais le fromage il put sa mère, et le fromage coule sur http://localhost:${PORT}`);
    
});