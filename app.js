const cors = require('cors');
const express = require('express');
const supa = require('@supabase/supabase-js');
const process = require('node:process');

const fs = require('fs');

// Escapes .env file load if using render because .env file is not in git repo
// Uses render environment variables instead 
if (fs.existsSync('.env')) {
    process.loadEnvFile();
}

const app = express();
app.use(cors());
const supaUrl = process.env.SUPABASE_URL;
const supaPubKey = process.env.SUPABASE_PUBLISHABLE_KEY;
const port = process.env.PORT;
const supabase = supa.createClient(supaUrl, supaPubKey);

module.exports = { app, supabase };

// importing all apis
require('./apis/eras');
require('./apis/artists');
require('./apis/galleries');
require('./apis/genres');
require('./apis/paintings');
require('./apis/counts');
require('./apis/default');

app.listen(port, (err) => {
    if (err) {
        if (err.code === 'EADDRINUSE') {
            console.error(`Port ${port} is already in use.`);
        } else {
            console.error('Server failed to start:', err);
        }
        process.exit(1);
    }
    console.log(supaUrl);
    console.log(`listening on port ${port}`);
});

