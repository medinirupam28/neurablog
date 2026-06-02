# Backend Deployment Guide

## Deployment Checklist

### Pre-Deployment Steps

- [ ] All tests passing
- [ ] Code reviewed
- [ ] Dependencies updated
- [ ] Environment variables configured
- [ ] Security best practices implemented
- [ ] Error logging configured
- [ ] Database backups enabled
- [ ] API documentation updated

## Development Setup

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Create .env file (copy from .env.example)
cp .env.example .env

# 3. Update .env with your local MongoDB
MONGODB_URI=mongodb://localhost:27017/neurablog

# 4. Seed database (optional)
npm run seed

# 5. Start development server
npm run dev
```

Server runs on: `http://localhost:5000`

## Production Setup

### Environment Configuration

Create `.env` file with production values:

```env
# Production settings
NODE_ENV=production
PORT=5000

# Secure MongoDB connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/neurablog?retryWrites=true&w=majority

# Strong JWT secret (change this!)
JWT_SECRET=your_very_long_and_complex_jwt_secret_key_here

# Frontend URL
CORS_ORIGIN=https://yourdomain.com
```

### Security Best Practices

1. **JWT Secret**
   - Use strong, random string (50+ characters)
   - Store securely (never commit to git)
   - Rotate periodically

2. **Database**
   - Use strong credentials
   - Enable MongoDB authentication
   - Use IP whitelist
   - Enable backups

3. **CORS**
   - Set specific frontend URL
   - Don't use wildcard in production

4. **Environment Variables**
   - Never commit `.env` to git
   - Use `.env.example` as template
   - Update secrets before deployment

## Deployment Platforms

### Option 1: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_jwt_secret
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

6. **View Logs**
   ```bash
   heroku logs --tail
   ```

### Option 2: AWS EC2

1. **Launch EC2 Instance**
   - Use Node.js AMI
   - Open port 5000
   - Create security group

2. **Connect and Setup**
   ```bash
   ssh -i key.pem ec2-user@instance-ip
   
   # Install Node.js
   curl -fsSL https://rpm.nodesource.com/setup_16.x | sudo bash -
   sudo yum install -y nodejs
   
   # Clone repository
   git clone your-repo-url
   cd neurablog/backend
   
   # Install dependencies
   npm install
   ```

3. **Create PM2 Startup Script**
   ```bash
   npm install -g pm2
   
   # Create ecosystem config
   pm2 ecosystem
   
   # Start application
   pm2 start ecosystem.config.js
   ```

4. **Set Environment Variables**
   ```bash
   export NODE_ENV=production
   export MONGODB_URI=your_mongodb_uri
   export JWT_SECRET=your_jwt_secret
   ```

### Option 3: DigitalOcean App Platform

1. **Create DigitalOcean Account**
   - Sign up for DigitalOcean
   - Add payment method

2. **Connect GitHub**
   - Link GitHub account
   - Select repository

3. **Configure App**
   - Select backend directory
   - Set Node.js runtime
   - Configure port to 5000

4. **Set Environment Variables**
   - Add in DigitalOcean dashboard
   - MONGODB_URI
   - JWT_SECRET

5. **Deploy**
   - Click "Deploy"
   - Monitor deployment

### Option 4: Railway

1. **Create Railway Account**
   - Sign up at railway.app
   - Connect GitHub

2. **Create New Project**
   - Select GitHub repository
   - Choose backend folder

3. **Configure Services**
   - Add MongoDB service
   - Configure environment variables

4. **Deploy**
   - Automatic deployment on push

### Option 5: Docker + Any Server

#### Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

ENV NODE_ENV=production

CMD ["npm", "start"]
```

#### Create docker-compose.yml
```yaml
version: '3.8'

services:
  backend:
    build: .
    ports:
      - "5000:5000"
    environment:
      NODE_ENV: production
      MONGODB_URI: ${MONGODB_URI}
      JWT_SECRET: ${JWT_SECRET}
    restart: unless-stopped
```

#### Deploy Docker
```bash
docker-compose up -d
```

## Monitoring & Logging

### PM2 Monitoring
```bash
pm2 monit
pm2 logs
pm2 save
```

### Error Tracking (Sentry)
```bash
npm install @sentry/node

# Add to server.js
const Sentry = require('@sentry/node');
Sentry.init({ dsn: 'YOUR_SENTRY_DSN' });
```

### Database Monitoring
- Monitor MongoDB metrics
- Set up alerts for connection issues
- Enable slow query logging

## Performance Optimization

### Caching
```bash
npm install redis
```

### Database Optimization
- Create indexes (already done in models)
- Use pagination
- Limit response fields
- Use projections

### API Optimization
- Enable gzip compression
- Use connection pooling
- Implement rate limiting
- Cache static responses

## Scaling

### Horizontal Scaling
- Use load balancer
- Run multiple instances
- Use process manager (PM2)
- Share session store (Redis)

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Add caching layer
- Use CDN for assets

## Backup Strategy

### Database Backups
- Enable MongoDB Atlas backups
- Create scheduled backups
- Test restore procedures
- Store backups securely

### Code Backups
- Use Git for version control
- Tag releases
- Create release notes
- Maintain changelog

## Rollback Plan

### Emergency Rollback
```bash
# With PM2
pm2 restart all

# With Docker
docker-compose down
docker-compose up -d
```

### Database Rollback
- Restore from backup
- Point to previous MongoDB snapshot
- Verify data integrity

## Monitoring & Health Checks

### Health Check Endpoint
```bash
curl https://yourdomain.com/api/health
```

### Automated Monitoring
```bash
# Uptime monitoring service
# Set up to ping /api/health every 5 minutes
```

### Log Aggregation
- Use ELK Stack or Datadog
- Monitor error rates
- Track response times
- Alert on failures

## Maintenance

### Regular Tasks
- Monitor error logs
- Review performance metrics
- Update dependencies
- Apply security patches
- Backup database
- Clean up old logs

### Update Dependencies
```bash
npm outdated
npm update
npm audit
npm audit fix
```

## Troubleshooting

### Out of Memory
- Check MongoDB connection pooling
- Increase Node.js heap size
- Enable garbage collection logging

### Slow Response Times
- Check database indexes
- Monitor query performance
- Enable caching
- Profile application

### Database Connection Issues
- Verify MongoDB URI
- Check IP whitelist
- Monitor connection pool
- Increase timeout

### High CPU Usage
- Profile application
- Check for infinite loops
- Monitor background jobs
- Optimize database queries

## Security Considerations

### API Security
- Rate limiting
- CORS configuration
- Input validation
- SQL injection prevention
- XSS prevention

### Infrastructure Security
- Firewall rules
- DDoS protection
- SSL/TLS certificates
- Regular security audits
- Dependency scanning

### Data Security
- Encrypt sensitive data
- Secure password storage
- API key rotation
- Access control
- Audit logging

## Cost Optimization

### Database
- Use shared MongoDB Atlas tier initially
- Scale as needed
- Monitor usage

### Hosting
- Start with shared hosting
- Scale to dedicated as needed
- Use auto-scaling for traffic spikes

### Tools
- Use free tiers when available
- Negotiate enterprise pricing
- Monitor spending

## Deployment Workflow

1. **Develop & Test Locally**
   ```bash
   npm run dev
   # Test all endpoints
   ```

2. **Commit & Push**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   git push origin main
   ```

3. **Staging Deployment**
   - Deploy to staging environment
   - Run integration tests
   - Verify with team

4. **Production Deployment**
   - Create release tag
   - Deploy to production
   - Monitor health check
   - Verify endpoints

5. **Post-Deployment**
   - Monitor error logs
   - Check performance metrics
   - Update documentation
   - Notify users if needed

## Continuous Deployment (CI/CD)

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Production
        run: |
          npm install
          npm run seed
          npm start
```

## Support & Documentation

For deployment-specific issues:
- Check platform documentation
- Review error logs
- Monitor system resources
- Test locally first

## Checklist Summary

**Before Going Live:**
- [ ] All environment variables configured
- [ ] Database backed up
- [ ] SSL certificate installed
- [ ] Monitoring enabled
- [ ] Error logging configured
- [ ] Health checks set up
- [ ] Security audited
- [ ] Documentation updated
- [ ] Team trained
- [ ] Rollback plan prepared
- [ ] Performance tested
- [ ] Load tested

**After Deployment:**
- [ ] All endpoints verified
- [ ] Health checks passing
- [ ] Error logs monitored
- [ ] Performance metrics reviewed
- [ ] User reported issues tracked
- [ ] Documentation updated
