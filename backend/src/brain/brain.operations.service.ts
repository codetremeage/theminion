import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { HttpException, HttpStatus } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

/**
 * Service responsible for fetching proactive suggestions from the Brain.
 * It forwards the request to the FastAPI `/operations` endpoint which
 * communicates with Qwen Cloud.
 */
@Injectable()
export class BrainOperationsService {
  private readonly baseUrl = 'http://localhost:8000/brain';

  constructor(private readonly httpService: HttpService) {}

  async getOperations(payload: any) {
    try {
      const url = `${this.baseUrl}/operations`;
      const response$ = firstValueFrom(this.httpService.post(url, payload));
      const response = await response$;
      return response.data;
    } catch (err) {
      // Transform any error into a proper HTTP exception for the controller
      throw new HttpException(
        { message: 'Failed to retrieve operations', error: err },
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}
