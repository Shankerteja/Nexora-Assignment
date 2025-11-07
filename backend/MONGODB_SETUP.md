# MongoDB Setup Guide

## Option 1: Local MongoDB Installation

### Windows
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Install MongoDB with default settings
3. Start MongoDB Service:
   ```powershell
   # Open PowerShell as Administrator
   net start MongoDB
   ```
   Or start it from Services (services.msc) - look for "MongoDB" service

### Mac (using Homebrew)
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

### Linux (Ubuntu/Debian)
```bash
# Install MongoDB
sudo apt-get install -y mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### Verify MongoDB is Running
```bash
# Check if MongoDB is running
mongosh --eval "db.version()"

# Or for older versions
mongo --eval "db.version()"
```

---

## Option 2: MongoDB Atlas (Cloud - Recommended)

1. **Create a Free Account**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up for a free account

2. **Create a Cluster**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select your preferred cloud provider and region
   - Click "Create"

3. **Configure Database Access**
   - Go to "Database Access" in the left menu
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter username and password (save these!)
   - Set privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access**
   - Go to "Network Access" in the left menu
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP address
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" in the left menu
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `ecommerce` (or your preferred database name)

6. **Update .env File**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
   PORT=5000
   ```

---

## Testing the Connection

After setting up MongoDB, test the connection:

```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected Successfully
Server is running on http://localhost:5000
```

---

## Troubleshooting

### Error: ECONNREFUSED
- **Cause**: MongoDB is not running
- **Solution**: Start MongoDB service (see Option 1)

### Error: Authentication failed
- **Cause**: Wrong username/password in connection string
- **Solution**: Check your .env file and verify credentials

### Error: IP not whitelisted (Atlas)
- **Cause**: Your IP address is not allowed in Atlas
- **Solution**: Add your IP to Network Access in Atlas

### Error: Timeout
- **Cause**: Network issues or MongoDB not accessible
- **Solution**: Check internet connection (for Atlas) or MongoDB service status (for local)

---

## Quick Start Commands

### Local MongoDB
```bash
# Windows - Start MongoDB
net start MongoDB

# Mac - Start MongoDB
brew services start mongodb-community

# Linux - Start MongoDB
sudo systemctl start mongodb
```

### Verify Connection
```bash
# Check if MongoDB is listening on port 27017
netstat -an | findstr 27017  # Windows
lsof -i :27017               # Mac/Linux
```

