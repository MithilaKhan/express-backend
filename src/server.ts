import express, { Request, Response } from "express";
import colors from 'colors';
import config from "./config";

const app = express();

app.get("/", (req: Request, res: Response) => {
  const date = new Date(Date.now());
  res.send(
    `<h1 style="text-align:center; color:#173616; font-family:Verdana;">Beep-beep! The server is alive and kicking.</h1>
    <p style="text-align:center; color:#173616; font-family:Verdana;">${date}</p>
    `,
  );
}); 

const port = typeof config.port === "number" ? config.port : Number(config.port);

app.listen(port, config.ip_address as string, () => {
  colors.bold.italic.bgGreen(
    `♻️ Worker ${process.pid} listening on ${config.ip_address}:${config.port}`,
  )
});


