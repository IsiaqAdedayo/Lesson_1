import { ConsoleLogger, Injectable } from '@nestjs/common';
import * as fs from 'fs';
import { promises as fsPromises } from 'fs';
import * as path from 'path';

@Injectable()
export class MyLoggerService extends ConsoleLogger {
  async logToFile(message: string) {
    const formattedEntry = `${Intl.DateTimeFormat('en-US', { dateStyle: 'short', timeStyle: 'medium' }).format(new Date())}\t${message}\n`;

    try {
      if (!fs.existsSync(path.join(__dirname, '..', '..', 'logs'))) {
        await fsPromises.mkdir(path.join(__dirname, '..', '..', 'logs'), {
          recursive: true,
        });
      }
      await fsPromises.appendFile(
        path.join(__dirname, '..', '..', 'logs', 'application.log'),
        formattedEntry,
      );
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message, error.stack, 'MyLoggerService');
        super.error(error.message, error.stack, 'MyLoggerService');
      }
    }
  }

  log(message: string, context?: string) {
    const timestamp = new Date().toISOString();
    const entryPoint = context ? `${context}\t${message}\t${timestamp}` : '';
    this.logToFile(entryPoint).catch((error) => {
      if (error instanceof Error) {
        console.error(error.message, error.stack, 'MyLoggerService');
        super.error(error.message, error.stack, 'MyLoggerService');
      }
    });
    super.log(message, entryPoint);
  }

  error(message: string, stackOrContext?: string) {
    const timestamp = new Date().toISOString();
    const entryPoint = stackOrContext
      ? `${stackOrContext}\t${message}\t${timestamp}`
      : '';
    this.logToFile(entryPoint).catch((error) => {
      if (error instanceof Error) {
        console.error(error.message, error.stack, 'MyLoggerService');
        super.error(error.message, error.stack, 'MyLoggerService');
      }
    });
    super.error(message, entryPoint);
  }

  warn(message: string, stackOrContext?: string) {
    const timestamp = new Date().toISOString();
    const entryPoint = stackOrContext
      ? `${stackOrContext}\t${message}\t${timestamp}`
      : '';
    this.logToFile(entryPoint).catch((error) => {
      if (error instanceof Error) {
        console.error(error.message, error.stack, 'MyLoggerService');
        super.error(error.message, error.stack, 'MyLoggerService');
      }
    });
    super.warn(message, entryPoint);
  }

  debug(message: string, context?: string) {
    const timestamp = new Date().toISOString();
    const entryPoint = context ? `${context}\t${message}\t${timestamp}` : '';
    this.logToFile(entryPoint).catch((error) => {
      if (error instanceof Error) {
        console.error(error.message, error.stack, 'MyLoggerService');
        super.error(error.message, error.stack, 'MyLoggerService');
      }
    });
    super.debug(message, entryPoint);
  }

  verbose(message: string, context?: string) {
    super.verbose(message, context);
  }
}
