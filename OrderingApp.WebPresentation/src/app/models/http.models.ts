import { HttpResourceRequest } from '@angular/common/http';

export type RestHttpResourceRequest = Omit<HttpResourceRequest, 'url' | 'method' | 'body'>;
