#!/usr/bin/env node

/**
 * Startup script for Agribot WhatsApp Chatbot
 * Handles initialization, health checks, and graceful startup
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// ANSI color codes for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

class AgribotStarter {
  constructor() {
    this.projectRoot = path.resolve(__dirname, '..');
    this.requiredEnvVars = [
      'WHATSAPP_ACCESS_TOKEN',
      'WHATSAPP_PHONE_NUMBER_ID', 
      'WHATSAPP_WEBHOOK_VERIFY_TOKEN'
    ];
  }

  /**
   * Main startup function
   */
  async start() {
    this.printBanner();
    
    try {
      await this.performPreflightChecks();
      await this.startServer();
    } catch (error) {
      this.error('❌ Startup failed:', error.message);
      process.exit(1);
    }
  }

  /**
   * Print startup banner
   */
  printBanner() {
    console.log(`${colors.green}${colors.bright}`);
    console.log('╔══════════════════════════════════════════════════════════════╗');
    console.log('║                                                              ║');
    console.log('║   🌾 AGRIBOT - WhatsApp Crop Recommendation Chatbot 🌾     ║');
    console.log('║                                                              ║');
    console.log('║   Smart India Hackathon 2025 - Team HackSmiths              ║');
    console.log('║   AI-powered farming assistant for Indian farmers           ║');
    console.log('║                                                              ║');
    console.log('╚══════════════════════════════════════════════════════════════╝');
    console.log(`${colors.reset}\n`);
  }

  /**
   * Perform pre-flight checks
   */
  async performPreflightChecks() {
    this.info('🔍 Running pre-flight checks...\n');

    // Check Node.js version
    await this.checkNodeVersion();
    
    // Check environment file
    await this.checkEnvironmentFile();
    
    // Check required environment variables
    await this.checkEnvironmentVariables();
    
    // Check required directories
    await this.checkDirectories();
    
    // Check dependencies
    await this.checkDependencies();
    
    this.success('✅ All pre-flight checks passed!\n');
  }

  /**
   * Check Node.js version
   */
  async checkNodeVersion() {
    const nodeVersion = process.version;
    const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
    
    this.info(`📋 Node.js version: ${nodeVersion}`);
    
    if (majorVersion < 18) {
      throw new Error(`Node.js 18.0.0 or higher required. Current: ${nodeVersion}`);
    }
    
    this.success('   ✅ Node.js version compatible');
  }

  /**
   * Check environment file exists
   */
  async checkEnvironmentFile() {
    const envPath = path.join(this.projectRoot, '.env');
    
    this.info('📄 Checking environment configuration...');
    
    if (!fs.existsSync(envPath)) {
      this.warn('   ⚠️  .env file not found, checking .env.example...');
      
      const examplePath = path.join(this.projectRoot, '.env.example');
      if (fs.existsSync(examplePath)) {
        this.warn('   📝 Please copy .env.example to .env and configure your settings');
        throw new Error('Environment file not configured');
      } else {
        throw new Error('No environment configuration found');
      }
    }
    
    this.success('   ✅ Environment file found');
  }

  /**
   * Check required environment variables
   */
  async checkEnvironmentVariables() {
    require('dotenv').config();
    
    this.info('🔑 Checking environment variables...');
    
    const missing = [];
    
    for (const envVar of this.requiredEnvVars) {
      if (!process.env[envVar]) {
        missing.push(envVar);
      } else {
        this.success(`   ✅ ${envVar} configured`);
      }
    }
    
    if (missing.length > 0) {
      this.error('   ❌ Missing required environment variables:');
      missing.forEach(envVar => {
        this.error(`      - ${envVar}`);
      });
      throw new Error('Required environment variables not configured');
    }

    // Check optional variables
    const optional = ['OPENWEATHER_API_KEY', 'GOOGLE_APPLICATION_CREDENTIALS'];
    optional.forEach(envVar => {
      if (process.env[envVar]) {
        this.success(`   ✅ ${envVar} configured (optional)`);
      } else {
        this.warn(`   ⚠️  ${envVar} not configured (optional)`);
      }
    });
  }

  /**
   * Check required directories exist
   */
  async checkDirectories() {
    this.info('📁 Checking directory structure...');
    
    const requiredDirs = ['logs', 'temp'];
    
    for (const dir of requiredDirs) {
      const dirPath = path.join(this.projectRoot, dir);
      
      if (!fs.existsSync(dirPath)) {
        this.warn(`   ⚠️  Creating missing directory: ${dir}`);
        fs.mkdirSync(dirPath, { recursive: true });
      }
      
      this.success(`   ✅ Directory exists: ${dir}`);
    }
  }

  /**
   * Check if dependencies are installed
   */
  async checkDependencies() {
    this.info('📦 Checking dependencies...');
    
    const packagePath = path.join(this.projectRoot, 'package.json');
    const nodeModulesPath = path.join(this.projectRoot, 'node_modules');
    
    if (!fs.existsSync(packagePath)) {
      throw new Error('package.json not found');
    }
    
    if (!fs.existsSync(nodeModulesPath)) {
      this.warn('   ⚠️  node_modules not found, please run: npm install');
      throw new Error('Dependencies not installed');
    }
    
    this.success('   ✅ Dependencies installed');
  }

  /**
   * Start the server
   */
  async startServer() {
    this.info('🚀 Starting Agribot server...\n');
    
    const serverPath = path.join(this.projectRoot, 'src', 'server.js');
    
    if (!fs.existsSync(serverPath)) {
      throw new Error('Server file not found: src/server.js');
    }

    // Spawn the server process
    const server = spawn('node', [serverPath], {
      stdio: 'inherit',
      cwd: this.projectRoot,
      env: { ...process.env }
    });

    // Handle server process events
    server.on('error', (error) => {
      this.error('❌ Failed to start server:', error.message);
      process.exit(1);
    });

    server.on('exit', (code, signal) => {
      if (code !== 0) {
        this.error(`❌ Server exited with code ${code} (signal: ${signal})`);
        process.exit(code);
      }
    });

    // Handle graceful shutdown
    const shutdown = () => {
      this.info('\n🛑 Shutting down Agribot...');
      server.kill('SIGTERM');
      
      setTimeout(() => {
        server.kill('SIGKILL');
      }, 5000);
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  }

  /**
   * Logging utilities
   */
  info(message) {
    console.log(`${colors.blue}${message}${colors.reset}`);
  }

  success(message) {
    console.log(`${colors.green}${message}${colors.reset}`);
  }

  warn(message) {
    console.log(`${colors.yellow}${message}${colors.reset}`);
  }

  error(message, details = '') {
    console.error(`${colors.red}${message}${colors.reset}`, details);
  }
}

// Start the application
if (require.main === module) {
  const starter = new AgribotStarter();
  starter.start().catch((error) => {
    console.error(`${colors.red}❌ Fatal error:${colors.reset}`, error.message);
    process.exit(1);
  });
}

module.exports = AgribotStarter;