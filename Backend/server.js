const express=require('express');
const cors=require('cors');
const env=require( 'dotenv/config');
const app=express();
const PORT=process.env.PORT || 4000 ;

app.use(cors());

app.use(express.json());
app.use(express.static('public'));

require('./db');

const routes=require('./routes');
app.use('/api',routes);



app.listen(PORT, () => {
    console.log(`Node.js HTTP server is running on port ${PORT}`);
});