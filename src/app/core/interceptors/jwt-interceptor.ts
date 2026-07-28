import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';
export const jwtInterceptor: HttpInterceptorFn = (req, next) => 
{
  const token = localStorage.getItem('token');
  //const start=Date.now();
  if (req.url.includes('/auth/login') || (req.url.includes('/auth/') && req.method === 'POST' && req.url.endsWith('/auth/'))) 
  {
    return next(req)/*.pipe(tap({
      next:(event)=>{
        if(event instanceof HttpResponse)
        {
          const elapsedTime =Date.now()-start;
          console.log('---Response Received---')
          console.log('URL: ',req.url)
          console.log('Status: ',event.status)
          console.log('Time: ',elapsedTime+'ms')
        }
      },
      error:(error)=>{
        const elapsedTime =Date.now()-start;
        console.error('---Request Failed---')
        console.error('URL: ',req.url)
        console.error('Error: ',error)
        console.error('Failed after: ',elapsedTime+'ms')
      }
    }));;*/
  }

  if (token)
  {
    const cloned = req.clone({
      setHeaders: 
      {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned)/*.pipe(tap({
      next:(event)=>{
        if(event instanceof HttpResponse)
        {
          const elapsedTime =Date.now()-start;
          console.log('---Response Received---')
          console.log('URL: ',req.url)
          console.log('Status: ',event.status)
          console.log('Time: ',elapsedTime+'ms')
        }
      },
      error:(error)=>{
        const elapsedTime =Date.now()-start;
        console.error('---Request Failed---')
        console.error('URL: ',req.url)
        console.error('Error: ',error)
        console.error('Failed after: ',elapsedTime+'ms')
      }
    }));*/
  }

  return next(req)/*.pipe(tap({
      next:(event)=>{
        if(event instanceof HttpResponse)
        {
          const elapsedTime =Date.now()-start;
          console.log('---Response Received---')
          console.log('URL: ',req.url)
          console.log('Status: ',event.status)
          console.log('Time: ',elapsedTime+'ms')
        }
      },
      error:(error)=>{
        const elapsedTime =Date.now()-start;
        console.error('---Request Failed---')
        console.error('URL: ',req.url)
        console.error('Error: ',error)
        console.error('Failed after: ',elapsedTime+'ms')
      }
    }));;*/
}
