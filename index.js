import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/modules", async (req, res) => {
  const modules = await prisma.module.findMany({
    include: {
      sections: {
        include: { cards: true },
        orderBy: { order: "asc" }
      }
    },
    orderBy: { order: "asc" }
  });
  res.json(modules);
});

app.post("/cards", async (req, res) => {
  const { content, sectionId, order } = req.body;
  const card = await prisma.card.create({
    data: { content, sectionId, order }
  });
  res.json(card);
});

app.put("/cards/:id", async (req, res) => {
  const card = await prisma.card.update({
    where: { id: Number(req.params.id) },
    data: { content: req.body.content }
  });
  res.json(card);
});

app.delete("/cards/:id", async (req, res) => {
  await prisma.card.delete({
    where: { id: Number(req.params.id) }
  });
  res.sendStatus(204);
});

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});