# 🗄️ Database Connection Setup

## Your Database Configuration

**Database Name:** `Ai_Gallary`  
**User:** `postgres`

## Connection String Format

Update your `.env.local` file with:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/Ai_Gallary
```

**Replace:**
- `YOUR_PASSWORD` with your PostgreSQL password
- `localhost` with your database host (if different)
- `5432` with your PostgreSQL port (if different)

## Example Connection Strings

### Local PostgreSQL
```env
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/Ai_Gallary
```

### Remote PostgreSQL
```env
DATABASE_URL=postgresql://postgres:yourpassword@your-host:5432/Ai_Gallary
```

### With SSL (Production)
```env
DATABASE_URL=postgresql://postgres:yourpassword@your-host:5432/Ai_Gallary?sslmode=require
```

## Quick Setup

1. **Edit `.env.local`:**
   ```env
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/Ai_Gallary
   ```

2. **Create admin user:**
   ```bash
   npm run create-admin
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

The database tables will be created automatically on first connection!

