# lockfox

A keyholder fox assistant for a furry chastity Discord server.

## Commands

- `/remind create|list|delete`: reminders, with a snooze button
- `/combo`: random combination for a combo lock or lockbox, hidden behind a spoiler
- `/timeoutself`: time yourself out for a while
- `/modmail`: privately message the moderators
- `/temperature`: convert between Celsius, Fahrenheit, and Kelvin
- `/ping`, `/headpat`, `/boop`

It also welcomes new members, logs edits/deletes/joins/leaves to a logging
channel, and answers when you ping it.

## Installation

```sh
cp .env.example .env
deno ci
deno task migrate
deno task generate
deno task sync
deno task start
```

`deno task migrate` applies pending Prisma migrations to the configured
database. Set `DATABASE_URL` before running it. `compose.yml` brings up
Postgres and Redis for local development.
