```bash
docker run --name leetlab \
  -e POSTGRES_USER=youruser \
  -e POSTGRES_PASSWORD=yourpassword \
  -e POSTGRES_DB=leetcode_db \
  -p 5432:5432 \
  -d postgres


## 🔗 Building the DATABASE_URL

The format for PostgreSQL connection string is:

postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
```

### For local docker setup:

```bash
DATABASE_URL="postgresql://youruser:yourpassword@localhost:5432/leetcode_db?schema=public"
```

## Useful docker commands

```bash
# Start container
docker start leetlab

# Stop container
docker stop leetlab

# Remove container
docker rm leetlab

# View logs
docker logs leetlab

# View running containers
docker ps

# View all containers (including stopped)
docker ps -a

# Restart container
docker restart leetlab

# connect to postgres directly
docker exec -it leetlab psql -U leetlab -d leetcode_db

# once inside try
\l              -- List all databases
\c leetcode_db  -- Connect to your database
\dt             -- List tables (empty initially)
\q              -- Quit

```

## Alternative: Using Docker Compose

create docker-compose.yml file in root directory

```yml
version: "3.8"

services:
  postgres:
    image: postgres:16-alpine
    container_name: leetlab
    restart: unless-stopped
    environment:
      POSTGRES_USER: leetlab
      POSTGRES_PASSWORD: leetlab123
      POSTGRES_DB: leetcode_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

Then use:

```bash
# Start
docker-compose up -d

# Stop
docker-compose down

# View logs
docker-compose logs -f
```

## Verify connection

```javascript
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function testConnection() {
  try {
    await prisma.$connect();
    console.log("✅ Database connection successful!");

    // Test query
    const result = await prisma.$queryRaw`SELECT NOW()`;
    console.log("📅 Database time:", result);

    await prisma.$disconnect();
    console.log("🔌 Disconnected");
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
    process.exit(1);
  }
}

testConnection();
```

Run it:

```bash
node test-db.js
```
