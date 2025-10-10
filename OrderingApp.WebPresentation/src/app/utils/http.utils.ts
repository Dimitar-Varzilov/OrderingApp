import { HttpResourceRequest } from '@angular/common/http';
import { httpMethods } from '../constants/http.constants';
import { RestHttpResourceRequest } from '../models/http.models';

export const buildHttpResourceRequest = <TBody = unknown>(
  url: string,
  method: (typeof httpMethods)[keyof typeof httpMethods],
  body?: TBody,
  requestOptions?: RestHttpResourceRequest
): HttpResourceRequest => {
  return {
    url,
    method,
    body,
    ...requestOptions,
  };
};
