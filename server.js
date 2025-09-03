import express from 'express';

const app = express();

const todoItem = ['vanila-js로 SSR만들기', '다음은 SSG 만들기', '다음은 Reac로 만들기']

const template = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
  </head>
  <body>
    <h1>Hello World</h1>
    <ul>
      ${todoItem.map((item) => `<li>${item}</li>`).join('')}
    </ul>
  </body>
  </html>
`;

app.get('/', (req, res) => {
  res.send(template);
});

app.listen(8000, () => {
  console.log('Server is running on port 8000');
});