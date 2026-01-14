import { Job, QueueOptions } from '../../types/queue';

type JobHandler = (job: Job) => Promise<void>;

export class JobQueue {
  private jobs: Job[] = [];
  private handlers: Map<string, JobHandler> = new Map();
  private processing = false;

  constructor(private options: QueueOptions = { concurrency: 1 }) {}

  async add(job: Job) {
    this.jobs.push(job);
    console.log(`[Queue] Added job ${job.id} of type ${job.type}`);
    this.process();
  }

  registerHandler(type: string, handler: JobHandler) {
    this.handlers.set(type, handler);
  }

  private async process() {
    if (this.processing || this.jobs.length === 0) return;

    this.processing = true;
    const job = this.jobs.shift();

    if (job) {
      const handler = this.handlers.get(job.type);
      if (handler) {
        try {
          console.log(`[Queue] Processing job ${job.id}...`);
          await handler(job);
          console.log(`[Queue] Job ${job.id} completed.`);
        } catch (error) {
          console.error(`[Queue] Job ${job.id} failed:`, error);
        }
      } else {
        console.warn(`[Queue] No handler for job type ${job.type}`);
      }
    }

    this.processing = false;
    // Process next if any
    if (this.jobs.length > 0) this.process();
  }
}

export const mainQueue = new JobQueue();
