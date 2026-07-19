import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

/**
 * Service that forwards AI related requests to the Brain FastAPI service.
 * The Brain service runs on http://localhost:8000 and exposes routes under /brain/*.
 */
@Injectable()
export class BrainService {
  private readonly baseUrl = 'http://localhost:8000/brain';

  constructor(private readonly httpService: HttpService) {}

  private async post<T>(path: string, payload: any): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const response$: Promise<AxiosResponse<T>> = firstValueFrom(
      this.httpService.post<T>(url, payload)
    );
    const response = await response$;
    return response.data;
  }

  async planGoal(data: any) {
    return this.post('/plan', data);
  }

  async assignWorkUnit(data: any) {
    return this.post('/assign', data);
  }

  async executeWorkUnit(data: any) {
    return this.post('/execute', data);
  }

  async learnFromReview(data: any) {
    return this.post('/learn', data);
  }

  async negotiate(data: any) {
    return this.post('/negotiate', data);
  }
}
