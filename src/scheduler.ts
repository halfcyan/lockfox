import { Queue, Worker } from "bullmq";
import { getRedisConnection } from "./util.ts";
import { handleReminderEvent } from "./commands/remind.ts";

export const reminderQueue = new Queue("reminder", {
  connection: getRedisConnection(),
});

const _reminder = new Worker(
  "reminder",
  async (job) => {
    if (job.name === "reminder") {
      await handleReminderEvent(job.data.id);
    }
  },
  {
    connection: getRedisConnection(),
  },
);
