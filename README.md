# Quest Board API

A REST API that turns tasks into an RPG adventure. Every task is a quest, its priority is the difficulty, and the person who takes it is the hero. When a quest is completed, the hero earns XP, and every 100 XP is a level up.

Built with Node.js and Express. Data is kept in `data/quests.json`, so there is no database to set up.

## Setup

You need Node.js 18 or newer.

```bash
git clone https://github.com/Ceydasdemir/Questboard.git
cd Questboard
npm install
npm start
```

The server starts at `http://localhost:3000`. If you want it to restart on file changes, use `npm run dev`.

## Project structure

```
src/
  index.js              server entry point
  routes/               path definitions
  controllers/          what each path does
  middleware/           logger, validation, error handling
  helpers/storage.js    safe reading and writing of the JSON file
data/                   quests.json is created here (not committed)
logs/                   requests.log is created here (not committed)
screenshots/            Postman test screenshots
PROJECT_OVERVIEW.docx   project overview document
```

## Endpoints

| Method | Path | What it does |
|---|---|---|
| GET | `/quests` | Lists all quests |
| GET | `/quests/:id` | Returns one quest |
| POST | `/quests` | Adds a new quest |
| PUT | `/quests/:id` | Updates a quest |
| DELETE | `/quests/:id` | Deletes a quest |
| GET | `/reports/summary` | Status counts and hero leaderboard |

### Quest fields

| Field | Required | Rule |
|---|---|---|
| `title` | yes | 3 to 100 characters |
| `description` | no | up to 500 characters |
| `priority` | yes | `low`, `medium` or `high` (XP: 10, 25, 50) |
| `assignee` | yes | 2 to 50 characters |
| `status` | no | `todo`, `in_progress` or `completed`. A new quest always starts as `todo` |

`id`, `xp`, `createdAt` and `updatedAt` are set by the server.

### Example request

```
POST /quests
Content-Type: application/json

{
  "title": "Write the dragon API",
  "description": "Finish the CRUD endpoints",
  "priority": "high",
  "assignee": "Musa"
}
```

A successful request returns `201 Created`. Invalid data returns `400`, and an unknown id returns `404`.

### List filters

`GET /quests` supports these query parameters:

- `status`, `priority`, `assignee`: return only matching quests
- `keyword`: searches titles and descriptions
- `sort`: `xp` (highest first) or `createdAt` (oldest first)
- `page` and `limit`: pagination, defaults are 1 and 10

Example: `GET /quests?status=todo&priority=high&page=1&limit=5`

## Logger

Every request is written to the console and to `logs/requests.log` in this format:

```
[2026-12-11T18:51:02.685Z] POST /quests -> 201 (3 ms)
```

## Data safety

When saving, the server first copies the current file to `quests.json.bak`, writes the new content to a `.tmp` file, and then replaces the real file with it. If the server stops in the middle of a write, the main file is not left half written. If the main file is damaged, the backup is read instead.

## Testing with Postman

1. Start the server.
2. Open a new request in Postman and set the address to `http://localhost:3000/quests`.
3. For POST, choose `raw` and `JSON` in the Body tab and paste the example above.
4. Try POST, GET (list and single), PUT and DELETE in turn, and take screenshots.
