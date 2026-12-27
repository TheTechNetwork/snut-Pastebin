> [!NOTE]  
> This is an updated fork. [The original Snut](https://github.com/CorentinTh/snut) is archived, and its author points to [Enclosed](https://github.com/CorentinTh/enclosed/) as the alternative.

# Snut

Another pastebin with a clean and minimalist ui. Made for selfhosting.

The original is online at [snut.thomasset.co](https://snut.thomasset.co/)

![screenshot](./.github/screenshot.png)

## Host your instance

### Installation

```shell
docker compose up -d --build
```

This builds the image from this repository, serves it on port 3000 and keeps the database in `./db`.

### Updating from the original version

- **Back up the database first.** The original never deleted expired pastes from SQLite. This version deletes them within seconds of its first start.
- `docker-compose.yml` now keeps the database in `./db` instead of `.db`. Stop the old container and move the folder before you start the new one:

  ```shell
  docker compose down
  cp -r .db db-backup
  mv .db db
  docker compose up -d --build
  ```

- `THROTTLE_TTL` is in milliseconds. If you set it in seconds, change it.
- For a Postgres server without SSL, set `DATABASE_SSL=false`.
- `DB_TYPE` and `DB_PATH`, which the old README named, never worked. The settings are `DATABASE_TYPE` and `DATABASE_PATH`.

### Configuration

| ENV variable       | Default value        | Format                                        | Description                                                                                       |
| ------------------ | -------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| NODE_ENV           | development          | production, development, test                 | The application environment.                                                                      |
| PORT               | 3000                 | port                                          | The port to bind.                                                                                 |
| MS_BEFORE_OUTDATED | 3600000              | Number                                        | The duration in ms before an entry is outdated.                                                   |
| CHECK_OUTDATED_MS  | 10000                | Number                                        | The interval in ms to check for outdated.                                                         |
| DATABASE_TYPE      | sqlite               | sqlite, mysql, postgres, cockroachdb, mariadb | The database type                                                                                 |
| DATABASE_PATH      | ./db.sqlite          | String                                        | Sqlite database path.                                                                             |
| DATABASE_URL       | postgres://localhost | String                                        | Database connexion URL.                                                                           |
| DATABASE_SSL       | true                 | Boolean                                       | Connect to the database URL over SSL (certificates are not verified).                             |
| THROTTLE_TTL       | 1800000              | Number                                        | Timeframe in ms for which requests are checked/remembered.                                        |
| THROTTLE_LIMIT     | 100                  | Number                                        | Max number of connections per route and client during THROTTLE_TTL before sending a 429 response. |

This table is generated with `pnpm doc:generateConfig`.

## Contribute

**Pull requests are welcome !** Feel free to contribute.

To contribute to this project, first clone this repo

```bash
git clone https://github.com/TheTechNetwork/snut-Pastebin.git
```

### Installation

You need Node.js 22.22 or newer (24 is what the Docker image uses) and [pnpm](https://pnpm.io/installation).

```bash
pnpm i
```

### Running the app

```bash
# development
pnpm dev
```

### Test

```bash
# unit tests
pnpm test

# end-to-end tests
pnpm test:e2e

# types and lint
pnpm typecheck
pnpm lint
```

## Credits

Coded with ❤️ by [Corentin Thomasset](https://github.com/CorentinTh).

Name found with ❤️ by [Aimie Tremoureux](https://twitter.com/dwenna_art).

## License

This project is under the [MIT license](LICENSE).
