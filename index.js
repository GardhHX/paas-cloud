const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Kelompok HAHA</title>
        <style>
          body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #0083B0, #00B4DB);
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #fff;
          }

          .card {
            background: rgba(255, 255, 255, 0.15);
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            backdrop-filter: blur(8px);
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            width: 350px;
          }

          h1 {
            margin-bottom: 10px;
            letter-spacing: 1px;
          }

          h3 {
            margin-bottom: 15px;
            font-weight: bold;
          }

          ul {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          li {
            margin-bottom: 8px;
            background: rgba(255, 255, 255, 0.25);
            padding: 10px;
            border-radius: 10px;
            font-weight: bold;
            color: #fff;
          }
        </style>
      </head>

      <body>
        <div class="card">
          <h1>KELOMPOK HAHA</h1>
          <h3>Anggota</h3>
          <ul>
            <li>Ahmad Farhan – 1203230008</li>
            <li>Gardha Dananjaya – 1203230105</li>
          </ul>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log("Server berjalan pada port " + PORT);
});
