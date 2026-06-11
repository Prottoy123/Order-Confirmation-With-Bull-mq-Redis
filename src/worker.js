import { Worker } from "bullmq";
import { connection } from "./queue.js";

const emailWorker = new Worker(
  "emails",
  async (job) => {
    console.log("processing Email Job...", job.id, job.name, job.data);
    (await new Promise((resolve) => setTimeout(resolve, 1500)),
   console.log("Email Job Completed!", job.id))
  },
  { connection },
);


worker.on("completed", (job) => {
  console.log("Job completed:", job.id);
});

worker.connection.on("error", (err) => {
  console.error("Worker connection error:", err);
})
