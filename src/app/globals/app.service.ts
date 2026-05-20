import { Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {catchError, Observable, throwError} from "rxjs";

@Injectable({
  providedIn: 'root',
})

export class AppService {

  constructor(private http: HttpClient) {
  }

  // GET
  Getusers(url_app: string): Observable<any> {

    return this.http
        .get<any>(url_app)
        .pipe(catchError(this.handleError));

  }

  // POST
  CreateUser(url_app: string, input: any): Observable<any> {

    return this.http
        .post<any>(url_app, input)
        .pipe(catchError(this.handleError));

  }

  // PUT
  UpdateUser(url_app: string, input: any): Observable<any> {

    return this.http
        .put<any>(url_app, input)
        .pipe(catchError(this.handleError));

  }

  // DELETE
  DeleteUser(url_app: string): Observable<any> {

    return this.http
        .delete<any>(url_app)
        .pipe(catchError(this.handleError));

  }

  handleError(error: HttpErrorResponse): Observable<any> {

    console.log('error', error);

    if (error.error?.message) {

      alert(error.error.message);

    } else {

      alert('Something went wrong');

    }

    return throwError(() => error);

  }

}
