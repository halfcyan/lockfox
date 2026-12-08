-- CreateTable
CREATE TABLE "Reminder" (
    "id" SERIAL NOT NULL,
    "userID" TEXT NOT NULL,
    "channelID" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "content" TEXT NOT NULL,
    "time" TIMESTAMP(3) NOT NULL,
    "link" TEXT NOT NULL,
    "reminderMessageID" TEXT,

    CONSTRAINT "Reminder_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Reminder_reminderMessageID_key" ON "Reminder"("reminderMessageID");
