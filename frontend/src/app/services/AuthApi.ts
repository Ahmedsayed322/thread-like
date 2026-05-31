import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiRes, login, newuserdata, signup } from '../models/auth';
import { take } from 'rxjs';
import { environment } from '../environments/environment.js';

@Injectable({
  providedIn: 'root',
})
export class AuthApi {
  private httpClient = inject(HttpClient);

  loginApi = (data: login) => {
    return this.httpClient
      .post<ApiRes>(
        environment.host + 'api/auth/login',
        {
          ...data,
        },
        { withCredentials: true },
      )
      .pipe(take(1));
  };
  signupApi = (data: signup) => {
    return this.httpClient.post<ApiRes>(
      environment.host + 'api/auth/register',
      {
        ...data,
      },
      { withCredentials: true },
    );
  };
  refreshToken = () => {
    return this.httpClient.get<ApiRes>(environment.host + 'api/auth/refresh-token', {
      withCredentials: true,
    });
  };
  getAuthDataApi = () => {
    return this.httpClient.get<ApiRes>(environment.host + 'api/auth/getData', {
      withCredentials: true,
    });
  };
  uploadProfilePicApi = (file: FormData) => {
    return this.httpClient.post<ApiRes>(environment.host + 'api/auth/upload/profile', file);
  };
  logout = (all: boolean) => {
    return this.httpClient.delete<ApiRes>(
      environment.host + `/api/auth/logout${all ? `?all=${all}` : ''}`,
    );
  };
  updateData = (body: newuserdata) => {
    return this.httpClient.patch<ApiRes>(environment.host + +'api/auth/edit', body);
  };
}
